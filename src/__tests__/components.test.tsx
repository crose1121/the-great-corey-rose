import { render, screen } from "@testing-library/react";
import SectionHeading from "@/components/SectionHeading";
import SkillCategory from "@/components/SkillCategory";
import Footer from "@/components/Footer";

// Mock IntersectionObserver
beforeAll(() => {
  const mockIntersectionObserver = jest.fn();
  mockIntersectionObserver.mockReturnValue({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  });
  window.IntersectionObserver = mockIntersectionObserver;
});

describe("SectionHeading", () => {
  it("renders the title", () => {
    render(<SectionHeading title="Test Title" />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("renders subtitle when provided", () => {
    render(<SectionHeading title="Title" subtitle="Subtitle text" />);
    expect(screen.getByText("Subtitle text")).toBeInTheDocument();
  });

  it("does not render subtitle when not provided", () => {
    const { container } = render(<SectionHeading title="Title" />);
    const paragraphs = container.querySelectorAll("p");
    expect(paragraphs).toHaveLength(0);
  });
});

describe("SkillCategory", () => {
  const mockCategory = {
    label: "Frontend",
    skills: ["React", "Next.js", "TypeScript"],
  };

  it("renders the category label", () => {
    render(<SkillCategory category={mockCategory} />);
    expect(screen.getByText("Frontend")).toBeInTheDocument();
  });

  it("renders all skills as chips", () => {
    render(<SkillCategory category={mockCategory} />);
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
  });
});

describe("Footer", () => {
  it("renders the copyright text", () => {
    render(<Footer />);
    expect(screen.getByText(/Corey Rose/)).toBeInTheDocument();
  });

  it("renders the current year", () => {
    render(<Footer />);
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });
});
