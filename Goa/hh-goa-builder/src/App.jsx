import React, { useRef, useState } from "react";
import html2canvas from "html2canvas";
import heic2any from "heic2any";
import "./App.css";

const STACKS = [
  "AI",
  "REACT",
  "PYTHON",
  "WEB3",
  "NODE",
  "DESIGN",
];

const BUILDER_CLASSES = [
  "GOA CODE WIZARD",
  "BEACH BYTE BUILDER",
  "SUNSET STACK SMITH",
  "COASTAL CODE CRAFTER",
  "GOA TECH NOMAD",
  "PARADISE DEBUGGER",
];

function App() {
  const [photo, setPhoto] = useState("");
  const [name, setName] = useState("");
  const [build, setBuild] = useState("");

  const [selectedStacks, setSelectedStacks] = useState([
    "AI",
    "REACT",
    "PYTHON",
  ]);

  const [builderClass, setBuilderClass] =
    useState("GOA CODE WIZARD");

  const [busy, setBusy] = useState(false);

  const fileInputRef = useRef(null);
  const downloadStageRef = useRef(null);

  const scrollToBuilder = () => {
    document
      .querySelector(".main-section")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  const handlePhoto = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const extension = file.name
      .split(".")
      .pop()
      .toLowerCase();

    const isHeic =
      extension === "heic" ||
      extension === "heif" ||
      file.type === "image/heic" ||
      file.type === "image/heif";

    try {
      let imageBlob = file;

      if (isHeic) {
        const converted = await heic2any({
          blob: file,
          toType: "image/png",
          quality: 0.95,
        });

        imageBlob = Array.isArray(converted)
          ? converted[0]
          : converted;
      }

      const reader = new FileReader();

      reader.onload = () => {
        setPhoto(reader.result);
      };

      reader.readAsDataURL(imageBlob);
    } catch (error) {
      console.error(error);
      alert(
        "Could not process this image. Please use JPG or PNG."
      );
    }

    event.target.value = "";
  };

  const toggleStack = (stack) => {
    if (selectedStacks.includes(stack)) {
      setSelectedStacks(
        selectedStacks.filter(
          (item) => item !== stack
        )
      );
      return;
    }

    if (selectedStacks.length >= 4) {
      alert("You can select up to 4 stacks.");
      return;
    }

    setSelectedStacks([
      ...selectedStacks,
      stack,
    ]);
  };

  const randomizeBuilder = () => {
    const available =
      BUILDER_CLASSES.filter(
        (item) => item !== builderClass
      );

    const random =
      available[
        Math.floor(
          Math.random() * available.length
        )
      ];

    setBuilderClass(random);
  };

  const createDownloadCanvas = async () => {
    if (!downloadStageRef.current) {
      throw new Error("Preview not found.");
    }

    return await html2canvas(
      downloadStageRef.current,
      {
        scale: 3,
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#00533e",
        logging: false,
      }
    );
  };

  const downloadCard = async () => {
    try {
      setBusy(true);

      const canvas =
        await createDownloadCanvas();

      const link =
        document.createElement("a");

      const safeName =
        (name.trim() || "builder").replace(
          /[^a-z0-9]/gi,
          "_"
        );

      link.download =
        `HHGOA2026_${safeName}.png`;

      link.href =
        canvas.toDataURL("image/png");

      link.click();
    } catch (error) {
      console.error(error);
      alert(
        "Could not download the Builder Pass."
      );
    } finally {
      setBusy(false);
    }
  };

  const shareToX = async () => {
    try {
      setBusy(true);

      const canvas =
        await createDownloadCanvas();

      const link =
        document.createElement("a");

      const safeName =
        (name.trim() || "builder").replace(
          /[^a-z0-9]/gi,
          "_"
        );

      link.download =
        `HHGOA2026_${safeName}.png`;

      link.href =
        canvas.toDataURL("image/png");

      link.click();

      const text =
        `Building in Goa with Hacker House Goa 2026 🌴💻\n` +
        `${name || "I'm a builder"} — ` +
        `${build || "building something awesome"}.\n\n` +
        `#FrameInGoa #HackerHouse`;

      window.open(
        "https://twitter.com/intent/tweet?text=" +
          encodeURIComponent(text),
        "_blank",
        "noopener,noreferrer"
      );
    } catch (error) {
      console.error(error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="app">

      {/* HERO */}

      <section
        className="hero"
        aria-label="Hacker House Goa 2026"
      >
        <button
          className="hero-hotspot hero-apply-hotspot"
          onClick={scrollToBuilder}
          aria-label="Apply Now"
        />

        <button
          className="hero-hotspot hero-create-hotspot"
          onClick={scrollToBuilder}
          aria-label="Create Builder ID"
        />
      </section>

      {/* MAIN */}

      <section className="main-section">

        {/* BUILDER PANEL */}

        <div className="builder-panel">

          <div className="panel-heading">

            <div className="heading-icon">
              ♙
            </div>

            <div className="heading-number">
              01
            </div>

            <div className="heading-title">
              BUILD YOUR IDENTITY
            </div>

          </div>

          <div className="panel-content">

            <div className="upload-row">

              <div className="upload-icon">
                ☁
              </div>

              <div className="upload-text">

                <strong>
                  Upload your photo
                </strong>

                <span>
                  JPG / PNG / HEIC
                </span>

              </div>

              <button
                className="upload-btn"
                onClick={() =>
                  fileInputRef.current?.click()
                }
              >
                UPLOAD
              </button>

              <input
                ref={fileInputRef}
                type="file"
                hidden
                accept=".jpg,.jpeg,.png,.heic,.heif,image/jpeg,image/png,image/heic,image/heif"
                onChange={handlePhoto}
              />

            </div>

            <div className="field">

              <label>
                Your Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                placeholder="Enter your name"
              />

            </div>

            <div className="field">

              <label>
                What do you build?
              </label>

              <input
                type="text"
                value={build}
                onChange={(event) =>
                  setBuild(event.target.value)
                }
                placeholder="e.g. AI / ML Builder, Full Stack Developer"
              />

            </div>

            <div className="stack-section">

              <label>
                Your Stack (select upto 4)
              </label>

              <div className="stack-buttons">

                {STACKS.map((stack) => (
                  <button
                    key={stack}
                    className={
                      "stack " +
                      (
                        selectedStacks.includes(
                          stack
                        )
                          ? "active"
                          : ""
                      )
                    }
                    onClick={() =>
                      toggleStack(stack)
                    }
                  >
                    {stack}
                  </button>
                ))}

              </div>

            </div>

            <div className="builder-class-section">

              <label>
                Builder Class
              </label>

              <div className="builder-class">

                <div className="magic-icon">
                  ✦
                </div>

                <div className="class-name">
                  {builderClass}
                </div>

                <button
                  className="random-btn"
                  onClick={randomizeBuilder}
                >
                  ⤨ RANDOMIZE
                </button>

              </div>

            </div>

            <div className="actions">

              <button
                className="download-btn"
                onClick={downloadCard}
                disabled={busy}
              >
                ↓{" "}
                {busy
                  ? "CREATING..."
                  : "DOWNLOAD CARD"}
              </button>

              <button
                className="share-btn"
                onClick={shareToX}
                disabled={busy}
              >
                ♧ SHARE TO X
              </button>

            </div>

          </div>

        </div>

        {/* LIVE PREVIEW */}

        <div className="preview-panel">

          <div className="preview-heading">

            <div className="heading-icon">
              ◉
            </div>

            <div className="heading-number">
              02
            </div>

            <div className="heading-title">
              LIVE PREVIEW
            </div>

            <div className="live">

              <span className="live-dot" />

              LIVE

            </div>

          </div>

          {/* EVERYTHING INSIDE THIS IS DOWNLOADED */}

          <div
            className="preview-content"
            ref={downloadStageRef}
          >

            {/* GOA BACKGROUND */}

            <div className="goa-background-palms">
              🌴
            </div>

            <div className="goa-background-palms right">
              🌴
            </div>

            <div className="goa-water">
              🌊
            </div>

            {/* =================================================
                ACTUAL PINK SCOOTER
                IMPORTANT:
                THIS IS OUTSIDE THE BUILDER CARD.
                IT SITS ON THE GREEN AREA.
            ================================================= */}

            <div
              className="scooter-decor"
              aria-hidden="true"
            />

            {/* BUILDER CARD */}

            <div className="builder-card">

              <div className="card-border">

                {/* FAINT GOA ART INSIDE CARD */}

                <div className="card-goa-art"></div>

                {/* SHELLS */}

                <div className="shell shell-left">
                  🐚
                </div>

                <div className="shell shell-left-bottom">
                  🐚
                </div>

                <div className="shell shell-right">
                  🐚
                </div>

                <div className="shell shell-right-bottom">
                  🐚
                </div>

                {/* CARD HEADER */}

                <div className="card-header">

                  <div className="card-logo">
                    HH
                  </div>

                  <div className="card-brand">

                    <div>
                      HACKER HOUSE
                    </div>

                    <small>
                      GOA • 2026
                    </small>

                  </div>

                  <div className="builder-pass">
                    BUILDER
                    <br />
                    PASS
                  </div>

                </div>

                {/* CARD BODY */}

                <div className="card-body">

                  <div className="photo-box">

                    {photo ? (

                      <img
                        src={photo}
                        alt="Builder"
                      />

                    ) : (

                      <div className="photo-placeholder">

                        <div className="person-icon">
                          ●
                        </div>

                        <div className="person-body">
                          ◉
                        </div>

                      </div>

                    )}

                  </div>

                  <div className="card-info">

                    <div className="stamp">
                      BUILD IN GOA
                    </div>

                    <h2>
                      {name || "YOUR NAME"}
                    </h2>

                    <div className="card-role">
                      {build || "AI / ML BUILDER"}
                    </div>

                    <div className="class-label">
                      BUILDER CLASS
                    </div>

                    <div className="class-box">
                      {builderClass}
                    </div>

                    <div className="mini-slogan">
                      BUILD • SHIP • REPEAT
                    </div>

                  </div>

                </div>

                {/* STACK */}

                <div className="card-stack-title">
                  YOUR STACK
                </div>

                <div className="card-stacks">

                  {selectedStacks.map(
                    (stack) => (
                      <span key={stack}>
                        {stack}
                      </span>
                    )
                  )}

                </div>

                {/* LOCATION */}

                <div className="card-location">

                  <span>
                    📍 GOA, INDIA
                  </span>

                  <span>
                    ▣ 28 – 31 OCT 2026
                  </span>

                </div>

                {/* BOTTOM */}

                <div className="card-bottom">

                  <div className="builder-id-block">

                    <b>
                      BUILDER ID
                    </b>

                    <span>
                      HH-GOA-2026
                    </span>

                  </div>

                  <div className="barcode">
                    ||||||||||||||||||||||||||||||||||||
                  </div>

                  <div className="goa-mark">
                    ✦ GOA ✦
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default App;