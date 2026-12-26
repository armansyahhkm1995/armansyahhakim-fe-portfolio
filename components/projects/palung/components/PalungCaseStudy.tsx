import { CaseStudyLayout, DEFAULT_CASE_STUDY_VARIABLES } from "@/components/projects/CaseStudyLayout";

import SectionDecisions from "./SectionDecisions";
import SectionHero from "./SectionHero";
import SectionScreens from "./SectionScreens";
import SectionStatus from "./SectionStatus";
import SectionStory from "./SectionStory";
import StickyNavigation from "./StickyNavigation";

export default function PalungCaseStudy() {
  return (
    <CaseStudyLayout variables={DEFAULT_CASE_STUDY_VARIABLES} navigation={<StickyNavigation />}>
      <SectionHero />
      <SectionStory />
      <SectionScreens />
      <SectionDecisions />
      <SectionStatus />
    </CaseStudyLayout>
  );
}
