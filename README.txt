ASCII Eyes: her video, written in "I LOVE YOU"

convert.html          Open in a browser (works on iPhone Safari).
                      1. "every letter is for you" types itself in the middle,
                      2. "I LOVE YOU" words fly in from every direction into a fast spiral
                         (the spiral keeps going if the video is still loading),
                      3. the spiral collapses into a glowing ball, bursts, and every letter lands,
                      4. then her video plays on a loop, made entirely of those words.
                      To put it on another website, copy:
                        - the <canvas id="ascii-eyes"></canvas> element
                        - the two <script> tags (her_eyes_video.js + the inline script)
                      and keep her_eyes_video.js next to the page.
her_eyes_video.js     The video packed as text, so the canvas can read its pixels on any
                      site and even when the page is opened straight from disk.
ascii_eyes.py         Python version (pygame + OpenCV), without the spiral intro.
her_eyes.mp4          The original video (used by ascii_eyes.py).

Settings at the top of convert.html: MSG, CAPTION, COLS/FS (letter size), CROP,
INTRO_TEXT (opening line), UNDER (how much of the real picture shows behind the
letters), HUE (letter brightness), TITLE/FLY_SPREAD/FLY_TIME/SWIRL/SPIN (intro timing).

iPhone notes: plays muted and inline; if Low Power Mode blocks autoplay it shows
"tap to begin". Drawing is sharp on Retina screens.
