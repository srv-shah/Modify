import { useEffect, useRef, useState } from "react";
import {
  FilesetResolver,
  FaceLandmarker,
} from "@mediapipe/tasks-vision";

export default function FaceExpression() {
  const videoRef = useRef(null);
  const faceLandmarkerRef = useRef(null);
  const animationRef = useRef(null);

  const [emotion, setEmotion] = useState("Waiting...");
  const [faceDetected, setFaceDetected] = useState(false);

  const detectEmotion = (face) => {
    const smile =
      (face.mouthSmileLeft || 0) +
      (face.mouthSmileRight || 0);

    const frown =
      (face.mouthFrownLeft || 0) +
      (face.mouthFrownRight || 0);

    const jawOpen = face.jawOpen || 0;
    const browUp = face.browInnerUp || 0;

    if (smile > 1.2) return "😊 Happy";

    if (frown > 0.8) return "😞 Sad";

    if (jawOpen > 0.7 && browUp > 0.5)
      return "😲 Surprised";

    if (jawOpen > 0.85)
      return "😮 Shocked";

    return "😐 Neutral";
  };


  function detect() {
      if (
        !videoRef.current ||
        !faceLandmarkerRef.current
      ) {
        animationRef.current =
          requestAnimationFrame(detect);
        return;
      }

      const results =
        faceLandmarkerRef.current.detectForVideo(
          videoRef.current,
          performance.now()
        );

      if (
        results.faceBlendshapes &&
        results.faceBlendshapes.length > 0
      ) {
        setFaceDetected(true);

        const blendshapes =
          results.faceBlendshapes[0].categories;

        const face = {};

        blendshapes.forEach((shape) => {
          face[shape.categoryName] = shape.score;
        });

        setEmotion(detectEmotion(face));
      } else {
        setFaceDetected(false);
        setEmotion("No Face Detected");
      }

      animationRef.current =
        requestAnimationFrame(detect);
    }

  useEffect(() => {
    let stream;

    async function init() {
      stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      videoRef.current.srcObject = stream;

      await new Promise((resolve) => {
        videoRef.current.onloadedmetadata = resolve;
      });

      await videoRef.current.play();

      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm"
      );

      faceLandmarkerRef.current =
        await FaceLandmarker.createFromOptions(
          vision,
          {
            baseOptions: {
              modelAssetPath:
                "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task",
            },
            runningMode: "VIDEO",
            numFaces: 1,
            outputFaceBlendshapes: true,
          }
        );

      // detect();
    }

    function detect() {
      if (
        !videoRef.current ||
        !faceLandmarkerRef.current
      ) {
        animationRef.current =
          requestAnimationFrame(detect);
        return;
      }

      const results =
        faceLandmarkerRef.current.detectForVideo(
          videoRef.current,
          performance.now()
        );

      if (
        results.faceBlendshapes &&
        results.faceBlendshapes.length > 0
      ) {
        setFaceDetected(true);

        const blendshapes =
          results.faceBlendshapes[0].categories;

        const face = {};

        blendshapes.forEach((shape) => {
          face[shape.categoryName] = shape.score;
        });

        setEmotion(detectEmotion(face));
      } else {
        setFaceDetected(false);
        setEmotion("No Face Detected");
      }

      animationRef.current =
        requestAnimationFrame(detect);
    }

    init();

    return () => {
      cancelAnimationFrame(animationRef.current);

      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        padding: "20px",
      }}
    >
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        width={600}
        style={{
          borderRadius: "12px",
          border: "2px solid #333",
        }}
      />

      <h2>
        Face: {faceDetected ? "✅ Detected" : "❌ Not Detected"}
      </h2>

      <h1>{emotion}</h1>

      <button onClick={()=>{
        
      }} className="expression-btn">Detect Expresion</button>
    </div>
  );
}