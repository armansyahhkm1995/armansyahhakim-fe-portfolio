import {
  StickyNavigation,
  SectionHero,
  SectionFriction,
  SectionMitigation,
  SectionMechanism,
  SectionOutput,
  SectionImpact,
} from ".";

import {
  CaseStudyLayout,
  DEFAULT_CASE_STUDY_VARIABLES,
} from "@/components/projects/CaseStudyLayout";

export default function BrandOpinionCaseStudy() {
  return (
    <CaseStudyLayout
      variables={DEFAULT_CASE_STUDY_VARIABLES}
      navigation={<StickyNavigation />}
    >
      <SectionHero />
      <SectionFriction />
      <SectionMitigation />
      <SectionMechanism />
      <SectionOutput />
      <SectionImpact />
    </CaseStudyLayout>
  );
}
