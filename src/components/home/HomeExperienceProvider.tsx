"use client";

import * as React from "react";
import { ExperienceBuilderModal } from "@/components/home/ExperienceBuilderModal";
import { LiveDemoModal } from "@/components/home/LiveDemoModal";
import { SuiteLightboxModal } from "@/components/home/SuiteLightboxModal";
import { FloatingCtaBar } from "@/components/home/FloatingCtaBar";

export interface BuilderPreset {
  occasion?: string;
  creating?: string;
  style?: string;
  tier?: string;
  designTitle?: string;
}

interface HomeExperienceContextValue {
  openBuilder: (preset?: BuilderPreset) => void;
  openDemo: (designId?: string) => void;
  openSuiteLightbox: (startIndex?: number) => void;
}

const HomeExperienceContext =
  React.createContext<HomeExperienceContextValue | null>(null);

export function useHomeExperience(): HomeExperienceContextValue {
  const ctx = React.useContext(HomeExperienceContext);
  if (!ctx) {
    throw new Error(
      "useHomeExperience must be used inside HomeExperienceProvider.",
    );
  }
  return ctx;
}

export function HomeExperienceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [builderOpen, setBuilderOpen] = React.useState(false);
  const [builderPreset, setBuilderPreset] = React.useState<
    BuilderPreset | undefined
  >(undefined);
  const [builderKey, setBuilderKey] = React.useState(0);

  const [demoOpen, setDemoOpen] = React.useState(false);
  const [demoId, setDemoId] = React.useState<string>("the-beginning");
  const [demoKey, setDemoKey] = React.useState(0);

  const [suiteOpen, setSuiteOpen] = React.useState(false);
  const [suiteIndex, setSuiteIndex] = React.useState(0);
  const [suiteKey, setSuiteKey] = React.useState(0);

  const openBuilder = React.useCallback((preset?: BuilderPreset) => {
    setBuilderPreset(preset);
    setBuilderKey((k) => k + 1);
    setBuilderOpen(true);
  }, []);

  const openDemo = React.useCallback((designId = "the-beginning") => {
    setDemoId(designId);
    setDemoKey((k) => k + 1);
    setDemoOpen(true);
  }, []);

  const openSuiteLightbox = React.useCallback((startIndex = 0) => {
    setSuiteIndex(startIndex);
    setSuiteKey((k) => k + 1);
    setSuiteOpen(true);
  }, []);

  const value = React.useMemo(
    () => ({ openBuilder, openDemo, openSuiteLightbox }),
    [openBuilder, openDemo, openSuiteLightbox],
  );

  return (
    <HomeExperienceContext.Provider value={value}>
      {children}

      <ExperienceBuilderModal
        key={`builder-${builderKey}`}
        open={builderOpen}
        onOpenChange={setBuilderOpen}
        preset={builderPreset}
      />

      <LiveDemoModal
        key={`demo-${demoKey}`}
        open={demoOpen}
        onOpenChange={setDemoOpen}
        designId={demoId}
        onRequestDesign={(designTitle, style, occasion) => {
          setDemoOpen(false);
          openBuilder({
            designTitle,
            style,
            occasion,
            creating: "Event Website",
          });
        }}
      />

      <SuiteLightboxModal
        key={`suite-${suiteKey}`}
        open={suiteOpen}
        onOpenChange={setSuiteOpen}
        initialIndex={suiteIndex}
      />

      <FloatingCtaBar onCreateClick={() => openBuilder()} />
    </HomeExperienceContext.Provider>
  );
}
