import React, { useEffect, useRef, useState } from "react";

export default function JitsiCall() {
  const jitsiContainer = useRef(null);
  const [room, setRoom] = useState("");
  const [api, setApi] = useState(null);

  const startMeeting = () => {
    if (!room) return;

    const domain = "meet.jit.si";
    const options = {
      roomName: room,
      width: "100%",
      height: 500,
      parentNode: jitsiContainer.current,
      userInfo: {
        displayName: "Buzquad User",
      },
      configOverwrite: {
        startWithAudioMuted: true,
      },
      interfaceConfigOverwrite: {
        TILE_VIEW_MAX_COLUMNS: 3,
        DISABLE_DOMINANT_SPEAKER_INDICATOR: true,
      },
    };

    const newApi = new window.JitsiMeetExternalAPI(domain, options);
    setApi(newApi);
  };

  useEffect(() => {
    return () => {
      if (api) {
        api.dispose();
      }
    };
  }, [api]);

  return (
    <div className="p-4">
      <div className="flex gap-2 mb-3">
        <input
          className="border p-2 flex-1"
          placeholder="Enter room name"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
        />
        <button
          className="bg-green-500 text-white px-4 rounded"
          onClick={startMeeting}
        >
          Start Call
        </button>
      </div>
      <div ref={jitsiContainer} className="w-full border rounded overflow-hidden"></div>
    </div>
  );
}
