import { resumeData } from "@/data/resume";

describe("Resume Data", () => {
  it("has all required top-level fields", () => {
    expect(resumeData.name).toBeDefined();
    expect(resumeData.tagline).toBeDefined();
    expect(resumeData.summary).toBeDefined();
    expect(resumeData.contact).toBeDefined();
    expect(resumeData.skills).toBeDefined();
    expect(resumeData.experience).toBeDefined();
    expect(resumeData.projects).toBeDefined();
    expect(resumeData.education).toBeDefined();
    expect(resumeData.competencies).toBeDefined();
  });

  it("has valid contact information", () => {
    expect(resumeData.contact.email).toContain("@");
    expect(resumeData.contact.linkedinUrl).toContain("linkedin.com");
    expect(resumeData.contact.githubUrl).toContain("github.com");
    expect(resumeData.contact.location).toBeTruthy();
  });

  it("has at least one skill category", () => {
    expect(resumeData.skills.length).toBeGreaterThan(0);
    resumeData.skills.forEach((category) => {
      expect(category.label).toBeTruthy();
      expect(category.skills.length).toBeGreaterThan(0);
    });
  });

  it("has at least one experience entry", () => {
    expect(resumeData.experience.length).toBeGreaterThan(0);
    resumeData.experience.forEach((exp) => {
      expect(exp.title).toBeTruthy();
      expect(exp.company).toBeTruthy();
      expect(exp.bullets.length).toBeGreaterThan(0);
    });
  });

  it("has at least one project", () => {
    expect(resumeData.projects.length).toBeGreaterThan(0);
    resumeData.projects.forEach((project) => {
      expect(project.name).toBeTruthy();
      expect(project.bullets.length).toBeGreaterThan(0);
    });
  });

  it("has at least one education entry", () => {
    expect(resumeData.education.length).toBeGreaterThan(0);
  });

  it("summary does not contain removed sentence fragment", () => {
    expect(resumeData.summary).not.toContain("from API integration to CI/CD pipeline configuration");
    expect(resumeData.summary).toContain("entire development lifecycle.");
  });
});
