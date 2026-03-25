import React, { useCallback, memo } from "react";
import { Field, Input, Textarea, Toggle, ChipGroup, Panel } from "../atoms";
import ColorPicker from "../ColorPicker";
import TypographySettings from "../TypographySettings";
import {
  ContentIcon,
  LayoutIcon,
  TypographyIcon,
  BackgroundIcon,
  ColorIcon,
} from "../icons";

// Local AnimationIcon to avoid missing export
const AnimationIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M6.5 6.5l-1-1M17.5 17.5l1 1M6.5 17.5l-1 1M17.5 6.5l1-1" />
    <circle cx="12" cy="12" r="4" />
  </svg>
);

// Helper number input component (reusable, avoids inline handlers)
const NumberInput = memo(
  ({ value, onChange, min = 0, step = 0.1, placeholder = "" }) => {
    const handleChange = useCallback(
      (e) => {
        const val = e.target.value === "" ? 0 : parseFloat(e.target.value);
        onChange(isNaN(val) ? 0 : val);
      },
      [onChange],
    );
    return (
      <Input
        type="number"
        value={value}
        onChange={handleChange}
        min={min}
        step={step}
        placeholder={placeholder}
      />
    );
  },
);

// Animation type options (must match GSAP_ENTRANCE keys)
const ANIMATION_TYPES = [
  { value: "fade", label: "Fade" },
  { value: "slide-up", label: "Slide Up" },
  { value: "slide-down", label: "Slide Down" },
  { value: "slide-left", label: "Slide Left" },
  { value: "slide-right", label: "Slide Right" },
  { value: "zoom", label: "Zoom In" },
  { value: "zoom-out", label: "Zoom Out" },
  { value: "bounce", label: "Bounce" },
  { value: "elastic", label: "Elastic" },
  { value: "blur", label: "Blur" },
  { value: "flip-x", label: "Flip X" },
  { value: "flip-y", label: "Flip Y" },
  { value: "rotate", label: "Rotate" },
];

const EASE_OPTIONS = [
  { value: "power1.out", label: "Power1 Out" },
  { value: "power2.out", label: "Power2 Out" },
  { value: "power3.out", label: "Power3 Out" },
  { value: "power4.out", label: "Power4 Out" },
  { value: "bounce.out", label: "Bounce" },
  { value: "elastic.out", label: "Elastic" },
  { value: "back.out", label: "Back" },
];

// Text animation options
const TEXT_ANIM_TYPES = [
  { value: "none", label: "None" },
  { value: "char", label: "Character by character" },
  { value: "word", label: "Word by word" },
];

export const HeroSettings = memo(
  ({
    selected,
    handleContentChange,
    handleStyleChange,
    updateSectionAnimation,
  }) => {
    const content = selected.content;
    const styles = selected.styles;
    const animation = selected.animation || {};

    // Memoize content handlers to prevent re‑renders
    const handleTitleChange = useCallback(
      (e) => handleContentChange("title", e.target.value),
      [handleContentChange],
    );
    const handleTaglineChange = useCallback(
      (e) => handleContentChange("tagline", e.target.value),
      [handleContentChange],
    );
    const handleSubtitleChange = useCallback(
      (e) => handleContentChange("subtitle", e.target.value),
      [handleContentChange],
    );
    const handleDescriptionChange = useCallback(
      (e) => handleContentChange("description", e.target.value),
      [handleContentChange],
    );
    const handleImageChange = useCallback(
      (e) => handleContentChange("image", e.target.value),
      [handleContentChange],
    );
    const handleCtaTextChange = useCallback(
      (e) => handleContentChange("ctaText", e.target.value),
      [handleContentChange],
    );
    const handleCtaUrlChange = useCallback(
      (e) => handleContentChange("ctaUrl", e.target.value),
      [handleContentChange],
    );
    const handleCta2TextChange = useCallback(
      (e) => handleContentChange("cta2Text", e.target.value),
      [handleContentChange],
    );
    const handleCta2UrlChange = useCallback(
      (e) => handleContentChange("cta2Url", e.target.value),
      [handleContentChange],
    );
    const handleGithubChange = useCallback(
      (e) => handleContentChange("github", e.target.value),
      [handleContentChange],
    );
    const handleLinkedinChange = useCallback(
      (e) => handleContentChange("linkedin", e.target.value),
      [handleContentChange],
    );
    const handleTwitterChange = useCallback(
      (e) => handleContentChange("twitter", e.target.value),
      [handleContentChange],
    );
    const handleDribbbleChange = useCallback(
      (e) => handleContentChange("dribbble", e.target.value),
      [handleContentChange],
    );

    const handleTypewriterChange = useCallback(
      (val) => {
        const words = val
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        handleContentChange("typewriterWords", words);
      },
      [handleContentChange],
    );

    const handleShowScrollChange = useCallback(
      (v) => handleContentChange("showScroll", v),
      [handleContentChange],
    );
    const handleShowSocialChange = useCallback(
      (v) => handleContentChange("showSocial", v),
      [handleContentChange],
    );

    // Text animation handlers
    const handleTextAnimType = useCallback(
      (v) => handleContentChange("textAnimation", v),
      [handleContentChange],
    );
    const handleTextAnimDuration = useCallback(
      (v) => handleContentChange("textAnimationDuration", v),
      [handleContentChange],
    );
    const handleTextAnimStagger = useCallback(
      (v) => handleContentChange("textAnimationStagger", v),
      [handleContentChange],
    );
    const handleTextAnimEase = useCallback(
      (v) => handleContentChange("textAnimationEase", v),
      [handleContentChange],
    );

    // Section entrance animation handlers
    const handleAnimationEnabled = useCallback(
      (v) => updateSectionAnimation("enabled", v),
      [updateSectionAnimation],
    );
    const handleAnimationType = useCallback(
      (v) => updateSectionAnimation("type", v),
      [updateSectionAnimation],
    );
    const handleAnimationDuration = useCallback(
      (v) => updateSectionAnimation("duration", v),
      [updateSectionAnimation],
    );
    const handleAnimationDelay = useCallback(
      (v) => updateSectionAnimation("delay", v),
      [updateSectionAnimation],
    );
    const handleAnimationEase = useCallback(
      (v) => updateSectionAnimation("ease", v),
      [updateSectionAnimation],
    );
    const handleAnimationStagger = useCallback(
      (v) => updateSectionAnimation("stagger", v),
      [updateSectionAnimation],
    );
    const handleAnimationRepeat = useCallback(
      (v) => updateSectionAnimation("repeat", v ? -1 : 0),
      [updateSectionAnimation],
    );
    const handleAnimationYoyo = useCallback(
      (v) => updateSectionAnimation("yoyo", v),
      [updateSectionAnimation],
    );

    const handleScrollTriggerEnabled = useCallback(
      (v) => {
        updateSectionAnimation("scrollTrigger", {
          ...animation.scrollTrigger,
          enabled: v,
        });
      },
      [updateSectionAnimation, animation.scrollTrigger],
    );

    const handleScrollTriggerStart = useCallback(
      (e) => {
        updateSectionAnimation("scrollTrigger", {
          ...animation.scrollTrigger,
          start: e.target.value,
        });
      },
      [updateSectionAnimation, animation.scrollTrigger],
    );

    const handleScrollTriggerEnd = useCallback(
      (e) => {
        updateSectionAnimation("scrollTrigger", {
          ...animation.scrollTrigger,
          end: e.target.value,
        });
      },
      [updateSectionAnimation, animation.scrollTrigger],
    );

    const handleScrollTriggerScrub = useCallback(
      (v) => {
        updateSectionAnimation("scrollTrigger", {
          ...animation.scrollTrigger,
          scrub: v,
        });
      },
      [updateSectionAnimation, animation.scrollTrigger],
    );

    const handleScrollTriggerMarkers = useCallback(
      (v) => {
        updateSectionAnimation("scrollTrigger", {
          ...animation.scrollTrigger,
          markers: v,
        });
      },
      [updateSectionAnimation, animation.scrollTrigger],
    );

    // Helper to convert comma‑separated string to array for typewriter words
    const typewriterString = (content.typewriterWords || []).join(", ");

    return (
      <>
        {/* ==================== CONTENT ==================== */}
        <Panel title="Content" icon={<ContentIcon size={18} />}>
          <Field label="Headline Title">
            <Input
              value={content.title || ""}
              onChange={handleTitleChange}
              placeholder="e.g., Hello World"
            />
          </Field>

          <Field label="Tagline (optional)">
            <Input
              value={content.tagline || ""}
              onChange={handleTaglineChange}
              placeholder="e.g., Creative Developer"
            />
          </Field>

          <Field label="Subtitle / Eyebrow">
            <Input
              value={content.subtitle || ""}
              onChange={handleSubtitleChange}
              placeholder="e.g., Welcome to my portfolio"
            />
          </Field>

          <Field label="Description / Bio">
            <Textarea
              rows={3}
              value={content.description || ""}
              onChange={handleDescriptionChange}
              placeholder="Tell your story..."
            />
          </Field>

          <Field label="Typewriter Words (comma separated)">
            <Input
              value={typewriterString}
              onChange={(e) => handleTypewriterChange(e.target.value)}
              placeholder="e.g., Full Stack Developer, MERN Expert, WebRTC Engineer"
            />
            <p className="text-xs text-slate-500 mt-1">
              Used only in the "Typewriter" layout
            </p>
          </Field>

          <Field label="Typewriter Speed (ms per character)">
            <NumberInput
              value={content.typewriterSpeed ?? 80}
              onChange={(v) => handleContentChange("typewriterSpeed", v)}
              min={30}
              step={10}
              placeholder="80"
            />
          </Field>

          <Field label="Hero Image URL (for split layout)">
            <Input
              value={content.image || ""}
              onChange={handleImageChange}
              placeholder="https://..."
            />
          </Field>

          <Field label="Primary Button Text">
            <Input
              value={content.ctaText || ""}
              onChange={handleCtaTextChange}
              placeholder="e.g., View My Work"
            />
          </Field>

          <Field label="Primary Button URL">
            <Input
              value={content.ctaUrl || ""}
              onChange={handleCtaUrlChange}
              placeholder="#projects"
            />
          </Field>

          <Field label="Secondary Button Text">
            <Input
              value={content.cta2Text || ""}
              onChange={handleCta2TextChange}
              placeholder="e.g., Download CV"
            />
          </Field>

          <Field label="Secondary Button URL">
            <Input
              value={content.cta2Url || ""}
              onChange={handleCta2UrlChange}
              placeholder="#contact"
            />
          </Field>

          <Toggle
            label="Show Scroll Indicator"
            checked={content.showScroll !== false}
            onChange={handleShowScrollChange}
          />

          <Toggle
            label="Show Social Icons"
            checked={content.showSocial || false}
            onChange={handleShowSocialChange}
          />

          {/* Social URLs – only shown if showSocial is true */}
          {content.showSocial && (
            <div className="space-y-2 mt-2">
              <Field label="GitHub URL">
                <Input
                  value={content.github || ""}
                  onChange={handleGithubChange}
                  placeholder="https://github.com/username"
                />
              </Field>
              <Field label="LinkedIn URL">
                <Input
                  value={content.linkedin || ""}
                  onChange={handleLinkedinChange}
                  placeholder="https://linkedin.com/in/username"
                />
              </Field>
              <Field label="Twitter URL">
                <Input
                  value={content.twitter || ""}
                  onChange={handleTwitterChange}
                  placeholder="https://twitter.com/username"
                />
              </Field>
              <Field label="Dribbble URL">
                <Input
                  value={content.dribbble || ""}
                  onChange={handleDribbbleChange}
                  placeholder="https://dribbble.com/username"
                />
              </Field>
            </div>
          )}
        </Panel>

        {/* ==================== LAYOUT & STYLE ==================== */}
        <Panel title="Layout & Style" icon={<LayoutIcon size={18} />}>
          <Field label="Layout">
            <ChipGroup
              options={[
                { value: "stacked", label: "Stacked" },
                { value: "split", label: "Split" },
                { value: "typewriter", label: "Typewriter" },
                { value: "overlay", label: "Glitch" },
              ]}
              value={styles?.layout || "stacked"}
              onChange={(v) => handleStyleChange("layout", v)}
            />
          </Field>

          {/* Text Alignment – only relevant for stacked layout */}
          {styles?.layout !== "split" && (
            <Field label="Text Alignment">
              <ChipGroup
                options={[
                  { value: "left", label: "Left" },
                  { value: "center", label: "Center" },
                  { value: "right", label: "Right" },
                ]}
                value={styles?.textAlign || "center"}
                onChange={(v) => handleStyleChange("textAlign", v)}
              />
            </Field>
          )}

          <Field label="Headline Size">
            <ChipGroup
              options={[
                { value: "text-4xl", label: "4xl" },
                { value: "text-5xl", label: "5xl" },
                { value: "text-6xl", label: "6xl" },
                { value: "text-7xl", label: "7xl" },
                { value: "text-8xl", label: "8xl" },
              ]}
              value={styles?.headlineSize || "text-6xl"}
              onChange={(v) => handleStyleChange("headlineSize", v)}
            />
          </Field>

          <Field label="Font Weight">
            <ChipGroup
              options={[
                { value: "font-light", label: "Light" },
                { value: "font-normal", label: "Normal" },
                { value: "font-semibold", label: "Semi" },
                { value: "font-bold", label: "Bold" },
                { value: "font-black", label: "Black" },
              ]}
              value={styles?.fontWeight || "font-bold"}
              onChange={(v) => handleStyleChange("fontWeight", v)}
            />
          </Field>

          <Toggle
            label="Gradient Headline Text"
            checked={styles?.gradientText || false}
            onChange={(v) => handleStyleChange("gradientText", v)}
          />
        </Panel>

        {/* ==================== COLORS ==================== */}
        <Panel title="Colors" icon={<ColorIcon size={18} />}>
          <Field label="Background Color">
            <ColorPicker
              value={styles?.bgColor || "#0f172a"}
              onChange={(v) => handleStyleChange("bgColor", v)}
              label="Background"
            />
          </Field>

          <Field label="Text Color">
            <ColorPicker
              value={styles?.textColor || "#ffffff"}
              onChange={(v) => handleStyleChange("textColor", v)}
              label="Text"
            />
          </Field>

          <Field label="Accent Color">
            <ColorPicker
              value={styles?.accentColor || "#6366f1"}
              onChange={(v) => handleStyleChange("accentColor", v)}
              label="Accent"
            />
          </Field>
        </Panel>

        {/* ==================== BACKGROUND FX ==================== */}
        <Panel title="Background FX" icon={<BackgroundIcon size={18} />}>
          <Field label="Pattern">
            <ChipGroup
              options={[
                { value: "none", label: "None" },
                { value: "dots", label: "Dots" },
                { value: "grid", label: "Grid" },
                { value: "diagonal", label: "Diagonal" },
              ]}
              value={styles?.bgPattern || "none"}
              onChange={(v) => handleStyleChange("bgPattern", v)}
            />
          </Field>

          <Toggle
            label="Animated Gradient Background"
            checked={styles?.animatedBg || false}
            onChange={(v) => handleStyleChange("animatedBg", v)}
          />

          <Toggle
            label="Floating Particles"
            checked={styles?.particles || false}
            onChange={(v) => handleStyleChange("particles", v)}
          />
        </Panel>

        {/* ==================== TEXT ANIMATIONS ==================== */}
        <Panel title="Text Animations" icon={<AnimationIcon size={18} />}>
          <Field label="Animation Type">
            <ChipGroup
              options={TEXT_ANIM_TYPES}
              value={content.textAnimation || "char"}
              onChange={handleTextAnimType}
            />
            <p className="text-xs text-slate-500 mt-1">
              Character‑by‑character works for headlines; word‑by‑word works for
              descriptions.
            </p>
          </Field>

          {content.textAnimation !== "none" && (
            <>
              <Field label="Duration (s)">
                <NumberInput
                  value={content.textAnimationDuration ?? 0.68}
                  onChange={handleTextAnimDuration}
                  min={0.2}
                  step={0.05}
                  placeholder="0.68"
                />
              </Field>
              <Field label="Stagger Delay (s)">
                <NumberInput
                  value={content.textAnimationStagger ?? 0.026}
                  onChange={handleTextAnimStagger}
                  min={0}
                  step={0.005}
                  placeholder="0.026"
                />
              </Field>
              <Field label="Easing">
                <ChipGroup
                  options={EASE_OPTIONS}
                  value={content.textAnimationEase || "power4.out"}
                  onChange={handleTextAnimEase}
                />
              </Field>
            </>
          )}
        </Panel>

        {/* ==================== GSAP SECTION ENTRANCE ANIMATION ==================== */}
        <Panel
          title="Section Entrance Animation"
          icon={<AnimationIcon size={18} />}
        >
          <Toggle
            label="Enable Entrance Animation"
            checked={animation.enabled !== false}
            onChange={handleAnimationEnabled}
          />

          {animation.enabled !== false && (
            <>
              <Field label="Animation Type">
                <ChipGroup
                  options={ANIMATION_TYPES}
                  value={animation.type || "fade"}
                  onChange={handleAnimationType}
                />
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Duration (s)">
                  <NumberInput
                    value={animation.duration ?? 0.8}
                    onChange={handleAnimationDuration}
                    min={0.1}
                    step={0.1}
                    placeholder="0.8"
                  />
                </Field>
                <Field label="Delay (s)">
                  <NumberInput
                    value={animation.delay ?? 0}
                    onChange={handleAnimationDelay}
                    min={0}
                    step={0.1}
                    placeholder="0"
                  />
                </Field>
              </div>

              <Field label="Easing">
                <ChipGroup
                  options={EASE_OPTIONS}
                  value={animation.ease || "power2.out"}
                  onChange={handleAnimationEase}
                />
              </Field>

              <Field label="Stagger (seconds between children)">
                <NumberInput
                  value={animation.stagger ?? 0}
                  onChange={handleAnimationStagger}
                  min={0}
                  step={0.05}
                  placeholder="0 (no stagger)"
                />
                <p className="text-xs text-slate-500 mt-1">
                  Staggers animation of headline, buttons, etc.
                </p>
              </Field>

              <Toggle
                label="Repeat (infinite)"
                checked={animation.repeat === -1}
                onChange={handleAnimationRepeat}
              />

              {animation.repeat === -1 && (
                <Toggle
                  label="Yoyo (reverse on repeat)"
                  checked={animation.yoyo || false}
                  onChange={handleAnimationYoyo}
                />
              )}

              <div className="border-t border-slate-200 dark:border-slate-700 my-4 pt-4">
                <Toggle
                  label="Use Scroll Trigger"
                  checked={animation.scrollTrigger?.enabled || false}
                  onChange={handleScrollTriggerEnabled}
                />

                {animation.scrollTrigger?.enabled && (
                  <div className="space-y-3 mt-3">
                    <Field label="Start">
                      <Input
                        value={animation.scrollTrigger.start || "top 80%"}
                        onChange={handleScrollTriggerStart}
                        placeholder="e.g., top 80%"
                      />
                    </Field>
                    <Field label="End">
                      <Input
                        value={animation.scrollTrigger.end || "bottom 20%"}
                        onChange={handleScrollTriggerEnd}
                        placeholder="e.g., bottom 20%"
                      />
                    </Field>
                    <Toggle
                      label="Scrub (animation linked to scroll)"
                      checked={animation.scrollTrigger.scrub || false}
                      onChange={handleScrollTriggerScrub}
                    />
                    <Toggle
                      label="Show Markers (debug)"
                      checked={animation.scrollTrigger.markers || false}
                      onChange={handleScrollTriggerMarkers}
                    />
                  </div>
                )}
              </div>
            </>
          )}
        </Panel>
        <TypographySettings
          styles={styles}
          handleStyleChange={handleStyleChange}
        />
      </>
    );
  },
);
