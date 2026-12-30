// Generated from the paper tables and per-question result files.
const CLIPS = {
 "lc-202": {
  "t": 202,
  "d": 1094,
  "pre": 20,
  "post": 10
 },
 "ets-2472": {
  "t": 2472,
  "d": 4941,
  "pre": 20,
  "post": 10
 },
 "lc-2069": {
  "t": 2069,
  "d": 3945,
  "pre": 20,
  "post": 10
 },
 "ets-3656": {
  "t": 3656,
  "d": 3816,
  "pre": 20,
  "post": 10
 },
 "kidney-643": {
  "t": 643,
  "d": 874,
  "pre": 20,
  "post": 10
 },
 "uterus-234": {
  "t": 234,
  "d": 896,
  "pre": 20,
  "post": 10
 },
 "lc-1195": {
  "t": 1195,
  "d": 1323,
  "pre": 20,
  "post": 10
 },
 "rarp-1270": {
  "t": 1270,
  "d": 5883,
  "pre": 20,
  "post": 10
 },
 "rarp-2633": {
  "t": 2633,
  "d": 5883,
  "pre": 20,
  "post": 10
 },
 "ets-5417": {
  "t": 5417,
  "d": 7649,
  "pre": 20,
  "post": 10
 },
 "rarp-3271": {
  "t": 3271,
  "d": 9443,
  "pre": 20,
  "post": 15
 },
 "lung-330": {
  "t": 330,
  "d": 523,
  "pre": 20,
  "post": 10
 },
 "lc-1226": {
  "t": 1226,
  "d": 2344,
  "pre": 20,
  "post": 10
 },
 "rarp-6187": {
  "t": 6187,
  "d": 8018,
  "pre": 20,
  "post": 10
 },
 "lc-27": {
  "t": 27,
  "d": 981,
  "pre": 20,
  "post": 10
 },
 "lc-512": {
  "t": 512,
  "d": 1094,
  "pre": 60,
  "post": 10
 }
};
const SAMPLES = {
 "AO": {
  "clip": "lc-202",
  "q": "How does Calot's triangle look now after the dissection so far?",
  "o": [
   "The Calot triangle became more clearly defined and open",
   "The Calot triangle was converted into a fully collapsed, tissue-covered field",
   "The Calot triangle remained essentially unchanged in appearance",
   "The Calot triangle became narrower and more compressed",
   "The Calot triangle became more obscured by residual tissue"
  ],
  "a": "A",
  "p": "AAAAAAAA",
  "n": 32,
  "short": false
 },
 "DR": {
  "clip": "kidney-643",
  "q": "Why is the bulldog clamp carefully taken off after completing the first layer of suturing?",
  "o": [
   "To restore blood flow to the renal artery and kidney to prevent thrombosis",
   "To restore blood flow to the renal vein and kidney to prevent ischemic damage",
   "To restrict blood flow to the renal artery and kidney to prevent ischemic damage",
   "To restore blood flow to the renal artery and kidney to prevent ischemic damage"
  ],
  "a": "D",
  "p": "DDDDDDDD",
  "n": 21,
  "short": false
 },
 "OS": {
  "clip": "lc-512",
  "q": "What work had been completed in the hepatocystic region by this point?",
  "o": [
   "Adherent tissue over the hepatocystic triangle was progressively dissected open, the upper structure was then retracted to maintain exposure, and afterward the field was further cleared around the same region",
   "The upper structure was retracted to expose the hepatocystic area, then adherent tissue over the hepatocystic triangle was progressively dissected open, and the dissection plane was extended as the field was further cleared around the same region",
   "The lower gallbladder bed was exposed first, then adherent tissue over the hepatocystic triangle was progressively dissected open, and finally the specimen was packaged for extraction",
   "The upper structure was retracted to expose the hepatocystic area, then the cystic duct was clipped and divided, and the operative segment ended with gallbladder-bed cautery away from the triangle",
   "The upper structure was retracted to maintain exposure, then the dissection plane was extended and the field further cleared around the same region, before any adherent tissue over the hepatocystic triangle was opened"
  ],
  "a": "B",
  "p": "BBABBBBB",
  "n": 30,
  "short": false
 },
 "PE": {
  "clip": "lc-1195",
  "q": "What was done with the gallbladder specimen before the cautery-cleaning view?",
  "o": [
   "The gallbladder was peeled further off the hepatic fossa",
   "The gallbladder specimen was fully captured in the retrieval bag and secured at the mouth",
   "The cystic duct was clipped and divided",
   "The specimen bag was being positioned at the port site",
   "The gallbladder specimen was still being separated from the liver bed",
   "The right upper quadrant was being irrigated and suctioned"
  ],
  "a": "B",
  "p": "BBBBEBBB",
  "n": 26,
  "short": false
 },
 "AT": {
  "clip": "ets-2472",
  "q": "What's this tissue layer we're dissecting?",
  "o": [
   "This is a thin dural layer being separated from the underlying sellar-region surface",
   "This is a periosteal or fibrous bony covering being elevated from the target-area wall",
   "This is scarred inflammatory granulation tissue overlying the operative target rather than a normal native membrane",
   "This is residual sinus-type mucosal lining being stripped from the exposed bony surface",
   "This is a thin capsule-like lesion surface being mobilized from the exposure bed",
   "This is an old hemostatic or reconstructive material layer being dissected free from the field"
  ],
  "a": "A",
  "p": "DDABABBB",
  "n": 15,
  "short": false
 },
 "IN": {
  "clip": "rarp-6187",
  "q": "What is the instrument on the right?",
  "o": [
   "Needle driver",
   "Monopolar curved scissors",
   "ProGrasp forceps",
   "Clip applier",
   "Suction–irrigation device"
  ],
  "a": "B",
  "p": "BBBBBBBB",
  "n": 28,
  "short": false
 },
 "SR": {
  "clip": "lc-27",
  "q": "Which option best describes the visible spatial relationship or instrument position in the provided frame sequence?",
  "o": [
   "The white instrument tip is not visible relative to the clipped grasper tip at the dissection site",
   "The white instrument tip is to the right of the clipped grasper tip at the dissection site",
   "The white instrument tip is directly above the clipped grasper tip at the dissection site",
   "The white instrument tip is directly below the clipped grasper tip at the dissection site"
  ],
  "a": "B",
  "p": "BBBBBBBB",
  "n": 24,
  "short": false
 },
 "FC": {
  "clip": "lc-2069",
  "q": "What is the current appearance of the liver bed?",
  "o": [
   "Bright red pinpoint oozing without blackened spots",
   "Patchy coagulation change with scattered carbonized specks",
   "Mostly hidden by smoke haze, difficult to see",
   "Diffusely smeared with brown fluid, obscuring detail",
   "Pale and blanched, with a smooth nonreactive look",
   "Diffuse edema and granularity with friable texture"
  ],
  "a": "B",
  "p": "BBBBBBBB",
  "n": 30,
  "short": false
 },
 "SP": {
  "clip": "rarp-1270",
  "q": "What surgical step is being performed?",
  "o": [
   "Ligation of the internal iliac artery",
   "Identification and dissection of the iliac vein and artery",
   "Exposure and control of the common femoral vessels",
   "Mobilization of the ureter"
  ],
  "a": "B",
  "p": "DBBBBBBB",
  "n": 28,
  "short": false
 },
 "OA": {
  "clip": "rarp-2633",
  "q": "What primary operative action is the right-hand instrument performing on upper tissue edge at this moment?",
  "o": [
   "The right-hand instrument is bluntly separating the upper tissue edge from adjacent tissue",
   "The right-hand instrument is performing energy dissection on the upper tissue edge",
   "The right-hand instrument is retracting the upper tissue edge by pulling it laterally",
   "The right-hand instrument is sharply cutting along the upper tissue edge",
   "The right-hand instrument is passing or handling suture through the upper tissue edge"
  ],
  "a": "E",
  "p": "EEEBEEEE",
  "n": 19,
  "short": false
 },
 "OI": {
  "clip": "rarp-3271",
  "q": "What's the goal of these last few trimming cuts?",
  "o": [
   "These cuts are to remove a small residual fascial veil that is limiting visualization, not to free the packet itself yet",
   "These cuts are to thin the attachment deliberately so the tissue can be peeled away bluntly rather than fully divided sharply",
   "These cuts are to complete detachment of the remaining sidewall attachment so the already mobilized tissue packet can come free",
   "These cuts are mainly to skeletonize and define the shiny underlying sidewall boundary before any further traction is applied",
   "These cuts are to recontour the edge of the specimen or packet so it can be retracted into a better orientation for the next step",
   "These cuts are to clear loose areolar tissue from a nearby cordlike structure to avoid placing the next division directly on it"
  ],
  "a": "C",
  "p": "CCACCCCC",
  "n": 30,
  "short": false
 },
 "RA": {
  "clip": "ets-3656",
  "q": "Do we have enough coverage to pack now?",
  "o": [
   "No, this is still an exposure-adjustment moment rather than true readiness to pack",
   "No, there is not enough stable contact surface yet because the graft is obscuring the landing zone",
   "Only partially; there is enough coverage for a small anchoring piece, but not for definitive full packing",
   "Yes, the opening and its margins are sufficiently exposed to place the packing now"
  ],
  "a": "D",
  "p": "DDD-CDDD",
  "n": 22,
  "short": false
 },
 "ST": {
  "clip": "uterus-234",
  "q": "What incision are we using here?",
  "o": [
   "Inframammary incision",
   "Vertical midline incision",
   "Mini laparotomy incision",
   "Midline closure"
  ],
  "a": "B",
  "p": "CBB-BBBB",
  "n": 26,
  "short": false
 },
 "PC": {
  "clip": "lc-1226",
  "q": "What boundary are we confirming before we divide any further?",
  "o": [
   "The team is confirming the junction between the clipped tubular pedicle and the wall of the retracted gallbladder so the next division stays on the pedicle side rather than entering the gallbladder",
   "The team is confirming the separation between two adjacent tubular elements so that only the intended one is further controlled or divided",
   "The team is confirming the posterior dissection window behind the pedicle to ensure there is a clear back wall before completing another clip or cut",
   "The team is confirming the boundary between the isolated pedicle and the adjacent fibrofatty tissue plane so they do not include surrounding tissue in the next divide",
   "The team is confirming the distal end of the already controlled segment so the next step does not extend into a deeper continuation of the same channel",
   "The team is confirming the limit between the clipped pedicle and the nearby hepatic-side attachment so the next action does not stray into the liver-side boundary"
  ],
  "a": "A",
  "p": "DABAAAAA",
  "n": 23,
  "short": false
 },
 "RP": {
  "clip": "lung-330",
  "q": "What should be noticed when dividing the anterior portion of the fissure using an endostapler?",
  "o": [
   "Ensure the upper lobe artery is preserved",
   "Ensure the lingular vein is preserved",
   "Ensure the lingular artery is preserved",
   "Ensure the lingular bronchus is preserved"
  ],
  "a": "C",
  "p": "CCCCCCCC",
  "n": 28,
  "short": false
 },
 "WT": {
  "clip": "ets-5417",
  "q": "From this view, what happens next?",
  "o": [
   "Begin preparing the reconstruction corridor for graft placement after confirming no active bleeding",
   "Continue debulking residual tumor from the sellar cavity with suction and curette/manipulator",
   "Begin final cavity check with both instruments held steady as the surgeon looks for a clean, stable sellar bed",
   "Introduce irrigation to clear the field and assess the sellar floor contour under direct view"
  ],
  "a": "B",
  "p": "BBBBBBBB",
  "n": 22,
  "short": false
 }
};
// Model, group, size, 16 category accuracies, micro, macro, then H/F/S/P on procedure and on instructional videos.
const ROWS = [
["Random", "Random", "", 23.5, 24.8, 23.6, 22.3, 21.6, 23.0, 21.0, 21.6, 23.4, 22.8, 19.5, 22.1, 24.7, 22.1, 19.4, 22.6, 22.0, 22.4, null, null, null, null, null, null, null, null],
["GPT-5.4 mini", "Proprietary", "", 61.5, 45.0, 67.4, 48.4, 47.5, 43.9, 62.3, 44.4, 38.3, 39.0, 42.9, 46.7, 51.3, 51.5, 40.3, 41.0, 45.7, 48.2, 61.7, 50.8, 41.0, 36.8, 51.1, 47.7, 49.9, 47.8],
["GPT-5.6-Sol", "Proprietary", "", 77.5, 57.7, 77.3, 64.8, 59.7, 55.7, 72.0, 60.2, 45.9, 50.3, 47.4, 49.9, 75.3, 57.3, 45.8, 60.6, 55.8, 59.8, 75.7, 53.5, 46.3, 45.2, 65.6, 69.7, 68.9, 60.9],
["Gemini-3.7-Flash", "Proprietary", "", 79.1, 57.0, 76.6, 63.7, 65.4, 61.9, 72.9, 57.9, 49.2, 50.6, 54.0, 50.8, 78.5, 60.2, 46.6, 56.5, 57.7, 61.3, 71.2, 54.5, 49.1, 43.1, 67.4, 76.5, 71.6, 61.9],
["Qwen3.8-Max", "Proprietary", "", 62.6, 55.7, 74.5, 59.1, 53.5, 37.7, 54.1, 46.6, 45.7, 43.1, 49.8, 42.2, 48.7, 54.4, 41.8, 55.2, 49.2, 51.5, 66.7, 52.9, 44.1, 40.6, 60.0, 44.3, 51.4, 56.9],
["MedGemma-1.5", "Medical", "4B", 46.5, 28.9, 50.4, 33.8, 32.6, 28.3, 36.2, 27.8, 35.9, 32.0, 22.2, 33.0, 41.8, 32.0, 19.4, 30.8, 31.4, 33.2, 42.8, 28.0, 28.9, 16.7, 37.3, 35.5, 42.2, 34.7],
["Hulu-Med", "Medical", "4B", 54.0, 38.3, 62.4, 44.5, 41.3, 34.4, 46.4, 45.9, 39.4, 39.9, 32.8, 46.7, 42.4, 36.9, 29.4, 42.2, 40.7, 42.3, 58.0, 42.4, 38.3, 25.4, 44.7, 40.1, 47.7, 46.0],
["HealthGPT-Pro", "Medical", "4B", 58.3, 36.2, 60.3, 45.2, 37.8, 34.8, 46.4, 39.8, 45.0, 40.7, 32.1, 43.1, 48.1, 42.7, 28.8, 41.6, 40.7, 42.6, 53.9, 37.8, 38.2, 26.0, 47.4, 40.5, 51.4, 45.5],
["HuatuoGPT-Vision", "Medical", "7B", 62.6, 31.5, 58.2, 33.8, 40.8, 32.0, 44.4, 33.8, 37.9, 34.9, 36.3, 42.8, 48.1, 47.6, 31.6, 39.0, 39.2, 41.0, 52.3, 34.1, 36.4, 27.1, 41.6, 43.1, 49.4, 46.8],
["Hulu-Med", "Medical", "7B", 57.2, 44.3, 64.5, 50.5, 46.3, 37.7, 46.9, 42.1, 39.9, 35.7, 32.2, 41.7, 51.3, 39.8, 29.0, 41.3, 41.1, 43.8, 59.3, 40.4, 35.6, 24.7, 50.9, 47.3, 50.6, 46.3],
["Lingshu", "Medical", "7B", 64.2, 41.6, 63.1, 40.6, 48.0, 36.1, 49.8, 38.3, 43.9, 36.2, 38.8, 39.4, 53.8, 45.6, 32.0, 41.0, 42.1, 44.5, 54.7, 43.3, 37.0, 23.9, 48.9, 45.0, 55.8, 52.0],
["HealthGPT-Pro", "Medical", "8B", 58.8, 43.0, 68.8, 44.8, 38.1, 43.9, 52.7, 42.1, 43.4, 39.2, 31.9, 41.2, 48.1, 47.6, 30.5, 43.8, 41.8, 44.9, 56.8, 39.8, 36.7, 26.8, 50.3, 46.6, 51.6, 49.5],
["MedGemma", "Medical", "27B", 49.2, 37.6, 50.4, 31.3, 29.4, 27.5, 39.1, 35.3, 36.3, 34.0, 23.1, 32.1, 32.9, 48.5, 25.1, 32.1, 32.6, 35.2, 44.9, 29.8, 29.6, 21.6, 38.4, 33.8, 38.8, 40.6],
["HuatuoGPT-Vision", "Medical", "34B", 52.4, 30.9, 68.1, 44.8, 40.8, 29.5, 50.7, 47.4, 37.6, 33.3, 37.5, 41.0, 43.7, 44.7, 27.9, 40.0, 39.4, 41.9, 58.0, 41.0, 36.8, 24.9, 43.7, 41.0, 42.5, 45.0],
["Hulu-Med", "Medical", "32B", 54.5, 49.0, 68.1, 44.5, 41.3, 32.4, 48.8, 37.6, 50.8, 44.2, 34.2, 43.5, 46.8, 52.4, 35.9, 48.9, 43.8, 45.8, 56.4, 43.1, 41.2, 32.8, 50.3, 37.0, 51.9, 54.0],
["Lingshu", "Medical", "32B", 62.6, 44.3, 70.9, 48.4, 49.5, 40.6, 54.1, 36.1, 47.4, 42.7, 38.6, 41.5, 54.4, 51.5, 30.5, 42.2, 44.6, 47.2, 62.1, 43.5, 40.1, 27.7, 52.0, 49.6, 57.3, 48.3],
["HealthGPT-Pro", "Medical", "27B", 69.5, 55.0, 73.8, 56.6, 57.5, 50.0, 63.8, 48.9, 47.4, 47.3, 51.5, 43.5, 57.0, 58.3, 46.0, 52.4, 52.2, 54.9, 69.5, 52.2, 45.4, 41.0, 59.4, 59.7, 60.2, 59.9],
["DeepSeek-VL2", "Generalist", "3B", 39.0, 36.9, 44.7, 37.7, 27.1, 21.3, 37.2, 27.1, 35.6, 32.2, 21.2, 37.1, 34.8, 33.0, 24.6, 34.0, 31.5, 32.7, 43.2, 27.5, 30.4, 17.8, 37.3, 28.2, 37.3, 42.1],
["Qwen3.5", "Generalist", "2B", 50.8, 32.2, 48.2, 34.2, 31.6, 34.0, 45.4, 30.1, 35.2, 33.6, 21.6, 30.3, 47.5, 39.8, 20.3, 29.8, 32.4, 35.3, 41.2, 27.6, 28.1, 14.6, 40.2, 42.6, 45.2, 39.4],
["Qwen3.5", "Generalist", "0.8B", 44.4, 42.3, 51.8, 40.2, 32.6, 32.0, 40.6, 30.8, 38.1, 33.6, 25.1, 23.9, 43.7, 33.0, 25.7, 38.4, 33.5, 36.0, 44.0, 26.9, 26.6, 16.3, 43.7, 41.4, 49.6, 48.5],
["InternVL3.5", "Generalist", "1B", 44.4, 46.3, 46.1, 38.8, 37.1, 28.7, 43.0, 32.3, 42.5, 28.7, 30.2, 26.7, 39.9, 42.7, 24.8, 35.9, 34.3, 36.8, 45.3, 33.5, 29.9, 22.2, 41.9, 37.8, 42.2, 41.1],
["MiniCPM-V-4.6", "Generalist", "1B", 48.7, 51.0, 57.4, 41.3, 29.6, 32.8, 44.0, 33.1, 33.2, 33.6, 22.9, 31.6, 46.2, 35.0, 26.1, 35.6, 34.3, 37.6, 53.1, 29.4, 27.8, 16.1, 45.6, 38.7, 47.2, 47.5],
["Qwen3-VL", "Generalist", "2B", 56.1, 38.3, 54.6, 42.3, 38.6, 36.1, 49.8, 34.6, 38.5, 32.3, 27.7, 37.4, 45.6, 48.5, 22.7, 41.9, 37.3, 40.3, 51.9, 34.9, 31.8, 18.0, 45.0, 45.0, 47.4, 49.8],
["Qwen3.5", "Generalist", "4B", 59.9, 48.3, 58.9, 49.5, 41.5, 42.2, 47.8, 36.1, 48.8, 44.0, 33.5, 38.9, 54.4, 47.6, 29.0, 43.5, 42.8, 45.2, 54.3, 35.3, 37.9, 22.8, 53.2, 49.8, 59.8, 52.2],
["Qwen3-VL", "Generalist", "4B", 60.4, 43.0, 66.7, 45.2, 50.2, 42.6, 49.8, 39.8, 43.7, 35.9, 43.2, 43.0, 53.2, 44.7, 35.7, 41.6, 44.1, 46.2, 58.8, 41.0, 39.4, 31.9, 49.5, 53.2, 55.1, 47.0],
["DeepSeek-VL2", "Generalist", "16B", 50.3, 34.2, 51.1, 34.2, 32.6, 23.4, 43.0, 36.8, 35.0, 29.9, 23.6, 37.3, 34.8, 35.9, 22.0, 40.3, 33.1, 35.3, 51.9, 34.1, 30.8, 18.8, 36.3, 31.9, 35.3, 43.6],
["InternVL3.5", "Generalist", "8B", 61.0, 50.3, 68.8, 52.7, 48.5, 39.8, 51.2, 47.4, 46.5, 34.6, 41.9, 44.0, 46.2, 45.6, 38.1, 44.8, 45.2, 47.6, 59.7, 48.4, 39.8, 35.9, 56.1, 45.0, 51.4, 47.8],
["MiniCPM-V-4.5", "Generalist", "8B", 64.7, 55.0, 69.5, 53.7, 44.8, 38.9, 44.9, 46.6, 46.8, 38.8, 38.3, 43.5, 46.8, 50.5, 36.8, 48.3, 45.2, 48.0, 61.3, 38.2, 39.4, 31.1, 58.8, 49.4, 53.8, 55.9],
["InternVL3.5", "Generalist", "14B", 63.1, 53.0, 68.8, 52.0, 53.5, 36.1, 59.9, 45.1, 40.1, 37.2, 43.4, 46.9, 50.0, 48.5, 37.5, 45.1, 46.2, 48.8, 61.7, 47.5, 39.5, 33.0, 56.3, 51.5, 56.8, 51.5],
["Qwen3.5", "Generalist", "9B", 65.2, 47.0, 58.2, 52.7, 49.5, 42.6, 54.1, 45.9, 48.6, 42.5, 41.6, 48.3, 52.5, 50.5, 35.7, 42.9, 46.7, 48.6, 60.9, 45.9, 43.4, 31.9, 53.2, 50.8, 55.8, 49.5],
["Qwen3-VL", "Generalist", "8B", 66.3, 46.3, 68.8, 50.9, 53.5, 42.6, 54.1, 45.1, 48.3, 39.7, 45.8, 43.0, 51.3, 44.7, 42.0, 42.9, 47.2, 49.1, 63.8, 48.0, 41.9, 36.4, 54.0, 51.7, 56.5, 50.0],
["Qwen3-VL", "Generalist", "32B", 60.4, 43.0, 78.7, 52.3, 55.7, 42.6, 64.3, 51.9, 44.5, 39.7, 49.1, 50.1, 56.3, 56.3, 35.9, 47.6, 49.0, 51.8, 61.7, 52.7, 44.6, 38.5, 55.3, 54.8, 56.0, 47.3],
["Qwen3.6", "Generalist", "27B", 69.0, 60.4, 78.7, 59.4, 52.0, 45.5, 60.4, 50.4, 50.3, 48.2, 45.6, 47.6, 58.2, 56.3, 41.2, 51.7, 51.6, 54.7, 67.1, 45.5, 45.5, 32.1, 64.9, 58.8, 62.5, 63.9],
["Qwen3.5", "Generalist", "27B", 75.4, 59.7, 78.7, 59.8, 50.2, 47.5, 65.7, 49.6, 51.0, 51.2, 46.7, 45.6, 63.3, 58.3, 35.9, 53.7, 52.1, 55.8, 67.1, 46.7, 45.4, 28.3, 67.2, 59.2, 68.4, 64.4]
];
// Cholec80 video 19: annotated phases and question times.
const CASE = {"end": 2424, "n": 126, "phases": [["CalotTriangleDissection", 0, 1549], ["ClippingCutting", 1549, 1704], ["GallbladderDissection", 1704, 2180], ["GallbladderPackaging", 2180, 2297], ["CleaningCoagulation", 2297, 2392], ["GallbladderRetraction", 2392, 2424]], "times": [5, 15, 35, 85, 150, 253, 283, 433, 506, 544, 618, 647, 739, 798, 817, 888, 1000, 1043, 1079, 1110, 1216, 1253, 1286, 1336, 1442, 1585, 1626, 1665, 1680, 1703, 1729, 1743, 1817, 1864, 1902, 1943, 2063, 2125, 2192, 2250, 2296, 2306, 2335, 2375, 2402, 2423]};
// Recorded answers of our model at eight moments of the same operation. a: answer (all match the reference), why/span: its evidence and when it was seen.
const OP = [
 {
  "t": 544,
  "n": "Clip now?",
  "k": 2,
  "q": "Are we ready to clip here?",
  "a": "Not yet. Exposure is still being built, so keep peeling the fibrofatty tissue.",
  "why": "The instrument is consistently dissecting and peeling away yellowish fibrofatty tissue from the target structure.",
  "then": "The surgeon kept dissecting. Clipping began about 17 minutes later.",
  "span": [
   529,
   544
  ]
 },
 {
  "t": 817,
  "n": "What is at risk?",
  "k": 3,
  "q": "What's the main structure at risk here?",
  "a": "The larger bile duct, deep to the current dissection plane."
 },
 {
  "t": 1216,
  "n": "Which tool?",
  "k": 1,
  "q": "Which instrument is coming into view from the right?",
  "a": "L-hook electrocautery instrument.",
  "why": "The instrument has a distinct L-shaped hook at the tip, visible throughout.",
  "span": [
   1201,
   1216
  ]
 },
 {
  "t": 1336,
  "n": "Wide enough?",
  "k": 2,
  "q": "Is this enough of a window to clip safely?",
  "a": "No, the opening is still too narrow. Peel away more tissue before clipping.",
  "then": "Dissection continued. Clipping began about 3.5 minutes later."
 },
 {
  "t": 1626,
  "n": "Safe to divide?",
  "k": 2,
  "q": "Do we have enough exposure to proceed safely here?",
  "a": "Yes, the tubular segment is separated all round and can be divided safely.",
  "then": "Clipping and cutting finished 78 seconds later."
 },
 {
  "t": 2063,
  "n": "What was done?",
  "k": 0,
  "q": "What was done at the upper gallbladder attachment before the camera settled on the area?",
  "a": "It was cauterized and divided along the liver bed.",
  "why": "A laparoscopic energy device (cautery hook) is actively dissecting and dividing the fibrous tissue of the gallbladder attachment from the liver bed.",
  "span": [
   2048,
   2063
  ]
 },
 {
  "t": 2335,
  "n": "Bleeding stopped?",
  "k": 2,
  "q": "Is hemostasis in the liver bed adequate, or does more need to be done?",
  "a": "A small superficial ooze persists, so more focal coagulation is needed.",
  "then": "Cleaning and coagulation went on for about another minute."
 },
 {
  "t": 2402,
  "n": "Extract now?",
  "k": 2,
  "q": "Are we all set to extract the specimen now?",
  "a": "Yes, the specimen is secured in the bag and lined up with the port.",
  "then": "The surgeon then drew the bag's string into the port."
 }
];
