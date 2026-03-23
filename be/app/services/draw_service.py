import cv2
import numpy as np


def draw_detections(image: np.ndarray, detections: list[dict]) -> np.ndarray:
    canvas = image.copy()
    for item in detections:
        x1, y1, x2, y2 = item["bbox"]
        label = f'{item["class_name"]} {item["confidence"]:.2f}'
        cv2.rectangle(canvas, (x1, y1), (x2, y2), (0, 255, 0), 2)
        cv2.putText(
            canvas,
            label,
            (x1, max(20, y1 - 8)),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.6,
            (0, 255, 0),
            2,
            cv2.LINE_AA,
        )
    return canvas