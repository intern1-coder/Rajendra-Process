import { beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";
import { createApp } from "../app.js";
import { resetKnowledgeCache } from "../lib/chatbot/knowledge.js";
import { resetRateLimits } from "../lib/rateLimit.js";

const mockCreateEnquiry = vi.fn();
const mockFindManyQa = vi.fn();

vi.mock("../lib/prisma.js", () => ({
  prisma: {
    enquiry: {
      create: (...args: unknown[]) => mockCreateEnquiry(...args),
    },
    qaEntry: {
      findMany: (...args: unknown[]) => mockFindManyQa(...args),
    },
  },
}));

describe("Backend API", () => {
  const app = createApp();

  beforeEach(() => {
    resetRateLimits();
    resetKnowledgeCache();
    mockCreateEnquiry.mockReset();
    mockFindManyQa.mockReset();
    mockFindManyQa.mockResolvedValue([]);
  });

  it("GET /api/health returns ok", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });

  it("GET /blank redirects 308 to /products/speciality-labels", async () => {
    const res = await request(app).get("/blank");
    expect(res.status).toBe(308);
    expect(res.headers.location).toBe("/products/speciality-labels");
  });

  describe("POST /api/chat", () => {
    it("returns an approved answer for a known question", async () => {
      const res = await request(app)
        .post("/api/chat")
        .send({ message: "where is your office" });
      expect(res.status).toBe(200);
      expect(res.body.ok).toBe(true);
      expect(res.body.result.kind).toBe("answer");
      expect(res.body.result.entryId).toBe("sample-2");
    });

    it("returns a fallback for an unknown question", async () => {
      const res = await request(app)
        .post("/api/chat")
        .send({ message: "what is the capital of france" });
      expect(res.status).toBe(200);
      expect(res.body.ok).toBe(true);
      expect(res.body.result.kind).toBe("fallback");
    });

    it("returns 422 on empty message", async () => {
      const res = await request(app).post("/api/chat").send({ message: "   " });
      expect(res.status).toBe(422);
      expect(res.body.ok).toBe(false);
    });

    it("returns 400 on invalid JSON", async () => {
      const res = await request(app)
        .post("/api/chat")
        .set("content-type", "application/json")
        .send("{bad");
      expect(res.status).toBe(400);
      expect(res.body.ok).toBe(false);
    });
  });

  describe("POST /api/enquiry", () => {
    const validPayload = {
      fullName: "Test User",
      phone: "9876543210",
      email: "test@example.com",
      enquiryType: "Other",
    };

    it("stores a valid enquiry and returns 201 with id", async () => {
      mockCreateEnquiry.mockResolvedValue({
        id: "uuid-1234",
        fullName: "Test User",
        companyName: "",
        phone: "9876543210",
        email: "test@example.com",
        projectLocation: "",
        enquiryType: "Other",
        message: "",
        ip: "::ffff:127.0.0.1",
        receivedAt: new Date("2026-12-01T12:00:00Z"),
      });

      const res = await request(app).post("/api/enquiry").send(validPayload);
      expect(res.status).toBe(201);
      expect(res.body).toEqual({ ok: true, id: "uuid-1234" });
      expect(mockCreateEnquiry).toHaveBeenCalledTimes(1);
    });

    it("drops honeypot submissions with 201 and id: null", async () => {
      const res = await request(app)
        .post("/api/enquiry")
        .send({ ...validPayload, website: "https://spam.example" });
      expect(res.status).toBe(201);
      expect(res.body).toEqual({ ok: true, id: null });
      expect(mockCreateEnquiry).not.toHaveBeenCalled();
    });

    it("returns 422 with field errors on invalid input", async () => {
      const res = await request(app)
        .post("/api/enquiry")
        .send({ ...validPayload, phone: "123" });
      expect(res.status).toBe(422);
      expect(res.body.ok).toBe(false);
      expect(res.body.fields?.phone).toBeDefined();
    });

    it("returns 429 after 5 enquiries from the same IP", async () => {
      mockCreateEnquiry.mockResolvedValue({
        id: "uuid-1",
        ...validPayload,
        companyName: "",
        projectLocation: "",
        message: "",
        ip: "1.2.3.4",
        receivedAt: new Date(),
      });

      for (let i = 0; i < 5; i += 1) {
        const okRes = await request(app)
          .post("/api/enquiry")
          .set("x-forwarded-for", "1.2.3.4")
          .send(validPayload);
        expect(okRes.status).toBe(201);
      }

      const limited = await request(app)
        .post("/api/enquiry")
        .set("x-forwarded-for", "1.2.3.4")
        .send(validPayload);
      expect(limited.status).toBe(429);
      expect(limited.body.ok).toBe(false);
    });
  });
});
