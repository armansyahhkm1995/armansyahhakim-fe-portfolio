import {
  StickyNavigation,
  SectionHero,
  SectionFriction,
  SectionStrategy,
  SectionMechanism,
  SectionOutput,
  SectionImpact,
} from ".";

import { CaseStudyLayout, DEFAULT_CASE_STUDY_VARIABLES } from "@/components/projects/CaseStudyLayout";

export default function EMSCaseStudyPage() {
  return (
    <CaseStudyLayout
      variables={DEFAULT_CASE_STUDY_VARIABLES}
      navigation={<StickyNavigation />}
    >
      <SectionHero />
      <SectionFriction />
      <SectionStrategy />
      <SectionMechanism />
      <SectionOutput />
      <SectionImpact />
    </CaseStudyLayout>
  );
}
