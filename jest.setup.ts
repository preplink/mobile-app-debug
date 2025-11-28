import "@testing-library/jest-dom";

// Mock Capacitor
jest.mock("@capacitor/core", () => ({
  Capacitor: {
    getPlatform: jest.fn(() => "web"),
  },
}));

jest.mock("@capacitor/storage", () => ({
  Storage: {
    get: jest.fn(),
    set: jest.fn(),
  },
}));
