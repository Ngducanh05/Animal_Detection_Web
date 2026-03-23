import React, { useRef } from "react";

export default function DropzoneCard({
  title,
  description,
  accept,
  file,
  onFileChange,
}) {
  const inputRef = useRef(null);

  const handleSelect = (event) => {
    const selected = event.target.files?.[0] || null;
    onFileChange(selected);
  };

  const handleOpenPicker = () => {
    inputRef.current?.click();
  };

  const handleClearFile = () => {
    onFileChange(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="av-panel av-stack-md">
      <div className="av-stack-sm">
        <h3>{title}</h3>
        <p className="av-muted">{description}</p>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        hidden
        onChange={handleSelect}
      />

      <div className="av-actions-row" style={{ alignItems: "center", flexWrap: "wrap" }}>
        <button
          type="button"
          className="av-btn av-btn-secondary"
          onClick={handleOpenPicker}
        >
          Chọn tệp
        </button>

        {file ? (
          <button
            type="button"
            className="av-btn av-btn-ghost"
            onClick={handleClearFile}
          >
            Xóa tệp
          </button>
        ) : null}

        <div className="av-file-pill">
          {file ? file.name : "Chưa có tệp nào được chọn"}
        </div>
      </div>
    </div>
  );
}