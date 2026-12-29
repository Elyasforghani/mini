"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  PROJECT_SCALES,
  PROJECT_STATUSES,
  PROJECT_TYPES,
  PROJECTS,
  type ProjectItem,
} from "@/data/projects";
import { TaperedDivider } from "./BrandMarks";
import { FolioFrame } from "./FolioFrame";

type FilterState =
  | { kind: "recents" }
  | { kind: "type"; value: string }
  | { kind: "status"; value: string }
  | { kind: "scale"; value: string };

export function ProjectsExplorer() {
  const [filter, setFilter] = useState<FilterState>({ kind: "recents" });
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(
    null,
  );
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    if (filter.kind === "recents") return PROJECTS;
    if (filter.kind === "type")
      return PROJECTS.filter((p) => p.type === filter.value);
    if (filter.kind === "status")
      return PROJECTS.filter((p) => p.status === filter.value);
    return PROJECTS.filter((p) => p.scale === filter.value);
  }, [filter]);

  const isActive = (kind: FilterState["kind"], value?: string) => {
    if (filter.kind !== kind) return false;
    if (kind === "recents") return true;
    return "value" in filter && filter.value === value;
  };

  const pillClass = (active: boolean) =>
    `text-left text-[12px] leading-[18px] px-[5px] py-[1px] rounded-[2px] transition-colors duration-200 ${
      active
        ? "bg-[#e11d2e] text-white"
        : "text-[#4d5854] hover:bg-[#e11d2e] hover:text-white"
    }`;

  return (
    <FolioFrame maxWidthClass="max-w-[1200px]">
      <div className="w-full h-full flex flex-col md:flex-row">
        {/* Mobile compact filter toggle */}
        <div className="flex md:hidden items-center justify-between px-3 py-2 border-b border-[#4d585433]">
          <span className="text-[12px] text-[#8f9592]">
            {filter.kind === "recents" ? "Recents" : filter.value} (
            {filteredProjects.length})
          </span>
          <button
            type="button"
            onClick={() => setMobileFilterOpen((o) => !o)}
            className="text-[12px] px-2 py-0.5 rounded-[2px] border border-[#4d585433] text-[#4d5854]"
          >
            {mobileFilterOpen ? "Close" : "Filter"}
          </button>
        </div>

        {/* Left Sidebar (#project-sidebar) */}
        <aside
          id="project-sidebar"
          className={`${
            mobileFilterOpen ? "flex" : "hidden"
          } md:flex relative w-full md:w-[225px] shrink-0 max-h-[55%] md:max-h-none border-b md:border-b-0 border-[#4d585422] h-auto md:h-full overflow-hidden flex-col px-4 py-3`}
        >
          {/* Default filter list (#project-types) slides left when hovering a card */}
          <div
            id="project-types"
            className={`nx-scroll overflow-y-auto h-full pr-1 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              hoveredProject
                ? "md:-translate-x-[105%] md:opacity-0 md:pointer-events-none"
                : "translate-x-0 opacity-100"
            }`}
          >
            <div className="mb-3">
              <button
                type="button"
                onClick={() => {
                  setFilter({ kind: "recents" });
                  setMobileFilterOpen(false);
                }}
                className={pillClass(isActive("recents"))}
              >
                Recents
              </button>
            </div>

            <div className="mb-3">
              <p className="text-[10px] uppercase tracking-[1.5px] text-[#8f9592] mb-1 px-[5px]">
                Types
              </p>
              <div className="flex flex-wrap md:flex-col items-start gap-0.5">
                {PROJECT_TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setFilter({ kind: "type", value: t });
                      setMobileFilterOpen(false);
                    }}
                    className={pillClass(isActive("type", t))}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-3">
              <p className="text-[10px] uppercase tracking-[1.5px] text-[#8f9592] mb-1 px-[5px]">
                Status
              </p>
              <div className="flex flex-wrap md:flex-col items-start gap-0.5">
                {PROJECT_STATUSES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setFilter({ kind: "status", value: s });
                      setMobileFilterOpen(false);
                    }}
                    className={pillClass(isActive("status", s))}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[1.5px] text-[#8f9592] mb-1 px-[5px]">
                Scale
              </p>
              <div className="flex flex-wrap md:flex-col items-start gap-0.5">
                {PROJECT_SCALES.map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => {
                      setFilter({ kind: "scale", value: sc });
                      setMobileFilterOpen(false);
                    }}
                    className={pillClass(isActive("scale", sc))}
                  >
                    {sc}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Slide-in hover info panel (#project-info) */}
          <div
            id="project-info"
            aria-hidden={!hoveredProject}
            className={`hidden md:flex flex-col justify-between absolute inset-0 px-4 py-4 bg-white transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              hoveredProject
                ? "translate-x-0 opacity-100"
                : "translate-x-[105%] opacity-0 pointer-events-none"
            }`}
          >
            {hoveredProject && (
              <>
                <div className="space-y-3">
                  <h2 className="text-[20px] leading-[25px] text-[#4d5854] font-semibold">
                    {hoveredProject.title}
                  </h2>
                  <hr className="nx-rule" />
                  <dl className="space-y-2 text-[12px]">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#8f9592]">Scale</dt>
                      <dd>{hoveredProject.scale}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#8f9592]">Type</dt>
                      <dd>{hoveredProject.type}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#8f9592]">Status</dt>
                      <dd>{hoveredProject.status}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#8f9592]">Year</dt>
                      <dd>{hoveredProject.year}</dd>
                    </div>
                  </dl>
                  {hoveredProject.awards.length > 0 && (
                    <>
                      <hr className="nx-rule" />
                      <div>
                        <p className="text-[10px] uppercase tracking-[1.5px] text-[#8f9592] mb-1">
                          Awards
                        </p>
                        <ul className="space-y-1 text-[11px] leading-[16px] text-[#4d5854]">
                          {hoveredProject.awards.map((award) => (
                            <li key={award}>{award}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}
                </div>
                <p className="text-[11px] tracking-[1px] text-[#e11d2e]">
                  Click for project details
                </p>
              </>
            )}
          </div>
        </aside>

        <TaperedDivider className="hidden md:block h-full" />

        {/* Right Scrollable 3-column square grid */}
        <section
          id="projects-list"
          className="flex-1 h-full overflow-y-auto nx-scroll p-2.5 md:p-4"
        >
          {filteredProjects.length === 0 ? (
            <div className="h-full flex items-center justify-center text-[13px] text-[#8f9592]">
              No projects match this filter.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-[5px]">
              {filteredProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  onMouseEnter={() => setHoveredProject(project)}
                  onMouseLeave={() => setHoveredProject(null)}
                  className="group relative aspect-square overflow-hidden rounded-[2px] bg-[#eceeed] block"
                >
                  {/* Secondary image sits underneath */}
                  <img
                    src={project.secondaryImage}
                    alt={`${project.title} interior`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Primary image fades out on hover */}
                  <img
                    src={project.primaryImage}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out group-hover:opacity-0"
                  />
                  {/* Optional corner geometric award badge */}
                  {project.badge && (
                    <span className="absolute top-2 right-2 z-10 px-1.5 py-0.5 text-[9px] font-semibold tracking-[1px] bg-[#e11d2e] text-white rounded-[2px] shadow-xs">
                      {project.badge}
                    </span>
                  )}
                  {/* Subtle title caption on mobile / focus */}
                  <div className="md:hidden absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/65 to-transparent">
                    <span className="text-[11px] text-white block truncate">
                      {project.title}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </FolioFrame>
  );
}
