import React from "react";
import { AnimationPanel } from '../animation';
import { TypographySettings } from '../TypographySettings';

const EducationSettings = (props) => {
  const selected = props?.selected || {};
  const content = selected?.content || {};
  const styles = selected?.styles || {};

  const handleContentChange = props?.handleContentChange || (() => {});
  const handleStyleChange = props?.handleStyleChange || (() => {});
  const updateSectionAnimation = props?.updateSectionAnimation || (() => {});

  const education = content?.education || [];

  const updateItem = (i, key, value) => {
    const updated = [...education];
    updated[i] = { ...updated[i], [key]: value };
    handleContentChange("education", updated);
  };

  const addItem = () => {
    handleContentChange("education", [
      ...education,
      {
        degree: "",
        institution: "",
        year: "",
        location: "",
        description: "",
        image: "",
      },
    ]);
  };

  const removeItem = (i) => {
    handleContentChange(
      "education",
      education.filter((_, idx) => idx !== i)
    );
  };

  const moveItem = (i, direction) => {
    const newIndex = i + direction;
    if (newIndex < 0 || newIndex >= education.length) return;
    const updated = [...education];
    [updated[i], updated[newIndex]] = [updated[newIndex], updated[i]];
    handleContentChange("education", updated);
  };

  const inputStyle = {
    width: "100%",
    padding: "8px 12px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    backgroundColor: "#fff",
    color: "#000",
    fontSize: "14px",
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: "80px",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "4px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#333",
  };

  return (
    <>
      <div style={{ padding: "16px", maxWidth: "800px", margin: "0 auto", backgroundColor: '#0f172a' }}>
        <div style={{ marginBottom: "24px" }}>
          <label className="text-sm font-medium text-slate-300 mb-1 block">Section Title</label>
          <input
            className="w-full bg-slate-800 border-none text-white px-3 py-2 rounded-lg text-sm"
            placeholder="Education"
            value={content?.title || ""}
            onChange={(e) => handleContentChange("title", e.target.value)}
          />
        </div>

        <div>
          <h3 className="text-sm font-medium text-slate-300 mb-2">Education Items</h3>
          {(education || []).map((item = {}, i) => (
            <div
              key={i}
              className="bg-slate-800 border border-slate-700 rounded-lg p-3 mb-3"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-slate-200">#{i + 1}</span>
                <div className="flex gap-2">
                  <button onClick={() => moveItem(i, -1)} disabled={i === 0} className="text-slate-400 hover:text-white">↑</button>
                  <button onClick={() => moveItem(i, 1)} disabled={i === education.length - 1} className="text-slate-400 hover:text-white">↓</button>
                  <button onClick={() => removeItem(i)} className="text-red-400 hover:text-red-300 text-xs px-2">✕</button>
                </div>
              </div>

              <div className="space-y-2">
                <input className="w-full bg-slate-900 border-none text-white px-3 py-2 rounded text-sm" placeholder="Degree" value={item?.degree || ""} onChange={(e) => updateItem(i, "degree", e.target.value)} />
                <input className="w-full bg-slate-900 border-none text-white px-3 py-2 rounded text-sm" placeholder="Institution" value={item?.institution || ""} onChange={(e) => updateItem(i, "institution", e.target.value)} />
                <input className="w-full bg-slate-900 border-none text-white px-3 py-2 rounded text-sm" placeholder="Year" value={item?.year || ""} onChange={(e) => updateItem(i, "year", e.target.value)} />
                <input className="w-full bg-slate-900 border-none text-white px-3 py-2 rounded text-sm" placeholder="Location" value={item?.location || ""} onChange={(e) => updateItem(i, "location", e.target.value)} />
                <textarea className="w-full bg-slate-900 border-none text-white px-3 py-2 rounded text-sm resize-none" rows="2" placeholder="Description" value={item?.description || ""} onChange={(e) => updateItem(i, "description", e.target.value)} />
                <input className="w-full bg-slate-900 border-none text-white px-3 py-2 rounded text-sm" placeholder="Image URL (Logo)" value={item?.image || ""} onChange={(e) => updateItem(i, "image", e.target.value)} />
              </div>
            </div>
          ))}

          <button
            onClick={addItem}
            className="w-full mt-2 py-2 border border-dashed border-indigo-500/50 rounded-lg text-sm text-indigo-400 hover:bg-indigo-500/10 transition-colors"
          >
            + Add Education
          </button>
        </div>
      </div>

      <TypographySettings styles={styles} handleStyleChange={handleStyleChange} />

      <div style={{ padding: "16px", maxWidth: "800px", margin: "0 auto", backgroundColor: '#0f172a' }}>
        <h3 className="text-sm font-medium text-slate-300 mb-4">Style Settings</h3>

        <div className="space-y-4">
          <div>
            <label className="text-xs text-slate-400 block mb-1">Theme</label>
            <select
              className="w-full bg-slate-800 border-none text-white px-3 py-2 rounded-lg text-sm"
              value={styles?.theme || "default"}
              onChange={(e) => handleStyleChange("theme", e.target.value)}
            >
              <option value="default">Default</option>
              <option value="glass">Glass Morphism</option>
              <option value="neumorphism">Neumorphism</option>
            </select>
          </div>

          <div className="flex justify-between items-center bg-slate-800 p-2 rounded-lg">
            <label className="text-sm text-slate-300 font-medium">Title Color</label>
            <input type="color" className="w-8 h-8 rounded cursor-pointer bg-transparent border-none p-0" value={styles?.titleColor || "#111111"} onChange={(e) => handleStyleChange("titleColor", e.target.value)} />
          </div>
          <div className="flex justify-between items-center bg-slate-800 p-2 rounded-lg">
            <label className="text-sm text-slate-300 font-medium">Text Color</label>
            <input type="color" className="w-8 h-8 rounded cursor-pointer bg-transparent border-none p-0" value={styles?.textColor || "#374151"} onChange={(e) => handleStyleChange("textColor", e.target.value)} />
          </div>
          <div className="flex justify-between items-center bg-slate-800 p-2 rounded-lg">
            <label className="text-sm text-slate-300 font-medium">Card Background</label>
            <input type="color" className="w-8 h-8 rounded cursor-pointer bg-transparent border-none p-0" value={styles?.cardBg || "#ffffff"} onChange={(e) => handleStyleChange("cardBg", e.target.value)} />
          </div>
          <div className="flex justify-between items-center bg-slate-800 p-2 rounded-lg">
            <label className="text-sm text-slate-300 font-medium">Section Background</label>
            <input type="color" className="w-8 h-8 rounded cursor-pointer bg-transparent border-none p-0" value={styles?.bgColor || "#f9fafb"} onChange={(e) => handleStyleChange("bgColor", e.target.value)} />
          </div>
          <div className="flex justify-between items-center bg-slate-800 p-2 rounded-lg">
            <label className="text-sm text-slate-300 font-medium">Timeline Color</label>
            <input type="color" className="w-8 h-8 rounded cursor-pointer bg-transparent border-none p-0" value={styles?.timelineColor || "#cbd5e1"} onChange={(e) => handleStyleChange("timelineColor", e.target.value)} />
          </div>
        </div>
      </div>

      <AnimationPanel selected={selected} updateSectionAnimation={updateSectionAnimation} />
    </>
  );
};

export default EducationSettings;
