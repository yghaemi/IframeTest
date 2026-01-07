import { useEffect, useRef,  } from "react";

import "./App.css";

function App() {
  const listenerAdded = useRef(false);
  const finalDeadline = new Date(
    new Date().getTime() + 7 * 24 * 60 * 60 * 1000
  );
  const handleCreate = () => {
    const payload = {
      courseId: "68b993ac3b003f6329b896b3",
      draftSubmissions: [
        {
          draftTitle: "introduction",
          draftDeadline: new Date(
            new Date().getTime() + 4 * 24 * 60 * 60 * 1000
          ),
          draftPointValue: 20,
          draftIndex: 0,
          draftType: "DRAFT",
          draftStatus:"UPDATE"
        },
        {
          draftTitle: "FINAL",
          draftDeadline: finalDeadline,
          draftPointValue: 80,
          draftIndex: 1,
          draftType: "FINAL",
          draftStatus:"UPDATE"

        },
      ] ,
      startDate: new Date(),
      endDate: finalDeadline,
      classTimeZone: "America/Nassau",
    };

    console.log("Sending message:", payload);
    const iframe = document.getElementById(
      "docs-online-viewer"
    ) as HTMLIFrameElement;
    iframe.contentWindow?.postMessage(
      {
        payload,
        type: "create_assignment",
        message: "Assignment data sent from ADAPT",
      },
      "*"
    );
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      listenerAdded.current = true;

      if (
        typeof event.data?.type === "string" &&
        event.data.type.startsWith("adapt_assignment_")
      ) {
        console.log("Assignment Create:", event);
      }
    };

    window.addEventListener("message", handleMessage, false);
    return () => {
      window.removeEventListener("message", handleMessage, false);
    };
  }, []);

  return (
    <>
      <form
        action="https://local.antecedentwriting.com/adapt/assignment/create"
        method="get"
        target="docs-online-viewer"
      >
        <button type="submit">start</button>
        <button type="button" onClick={handleCreate} style={{ marginLeft: "10px" }}>
          Inject Data
        </button>
      </form>

      <iframe
        title="This is a unique title"
        id="docs-online-viewer"
        name="docs-online-viewer"
        style={{ width: "80vw", height: "90vh", border: "1px solid black" }}
      ></iframe>
    </>
  );
}

export default App;
