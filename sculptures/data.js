/* Everything on the Geometric Sculptures site lives in this list. To add one, see "Geometric Sculptures" in the README.

   STYLES: the kinds of build, in the order they are shown.
   SCULPTURES: id, name, group (heading on the first page; the first style's picture is used there),
     styles: { <style>: { pieces, shapes, pages, dims: [length, width, height] in inches as printed, sqft } }
   Files, by name:  img/<id>-<style>.webp, img/<id>-<style>-exploded.webp, files/<id>-<style>.pdf, pieces/<id>-<style>.json */
const STYLES = {
  welded:   { name: "3D Welded", tag: "Simple panels, repeated shapes",
              about: "Flat panels welded edge to edge into a hollow sculpture. Shapes repeat as much as possible, so there is less to trace.",
              fullSize: true, metal: { name: "16 gauge steel", lb: 2.5 } },
  detailed: { name: "3D Detailed", tag: "More panels, more lifelike",
              about: "A finer version with many more panels, eyes and a more natural shape. More cutting and welding, and a more realistic result.",
              fullSize: false, metal: { name: "16 gauge steel", lb: 2.5 } },
  flat:     { name: "Flat Wall Art", tag: "A metal mosaic for the wall",
              about: "Flat pieces set side by side in a side-view picture, with flat bar welded across the back.",
              fullSize: true, metal: { name: "16 gauge steel", lb: 2.5 } },
  slotted:  { name: "Slotted 3D", tag: "Plates that lock together",
              about: "A few big plates with slots that slide into each other. The fewest parts and the least welding.",
              fullSize: true, metal: { name: "1/8 inch steel", lb: 5.1 } },
};

const CAR_METAL = { welded: { name: "18 gauge steel", lb: 2 }, flat: { name: "18 gauge steel", lb: 2 }, slotted: { name: "14 gauge steel", lb: 3.1 } };

const SCULPTURES = [
  { id: "deer", name: "Deer", group: "Animals", styles: {
      welded:   { pieces: 211, shapes: 51, pages: 19, dims: [38.8, 15.2, 48.0], sqft: 12.7 },
      detailed: { pieces: 771, shapes: 338, pages: 119, dims: [52.3, 22.1, 60.0], sqft: 20.1 },
      flat:     { pieces: 55, shapes: 25, pages: 11, dims: [32.5, 0.0, 48.0], sqft: 3.5 },
      slotted:  { pieces: 29, shapes: 10, pages: 12, dims: [38.8, 15.2, 48.0], sqft: 6.1 },
  } },
  { id: "moose", name: "Moose", group: "Animals", styles: {
      welded:   { pieces: 195, shapes: 55, pages: 23, dims: [49.0, 40.1, 48.0], sqft: 22.2 },
      detailed: { pieces: 782, shapes: 341, pages: 120, dims: [56.1, 42.7, 60.0], sqft: 27.8 },
      flat:     { pieces: 83, shapes: 28, pages: 12, dims: [41.6, 0.0, 48.0], sqft: 6.4 },
      slotted:  { pieces: 15, shapes: 10, pages: 24, dims: [49.0, 40.1, 48.0], sqft: 12.8 },
  } },
  { id: "bear", name: "Bear", group: "Animals", styles: {
      welded:   { pieces: 206, shapes: 63, pages: 40, dims: [65.9, 22.0, 36.0], sqft: 43.2 },
      detailed: { pieces: 500, shapes: 190, pages: 69, dims: [108.8, 37.6, 60.0], sqft: 106.8 },
      flat:     { pieces: 76, shapes: 26, pages: 12, dims: [59.3, 0.0, 36.0], sqft: 9.3 },
      slotted:  { pieces: 13, shapes: 9, pages: 38, dims: [65.9, 22.0, 36.0], sqft: 24.7 },
  } },
  { id: "cat", name: "Cat", group: "Animals", styles: {
      welded:   { pieces: 182, shapes: 56, pages: 21, dims: [41.0, 8.8, 36.0], sqft: 11.7 },
      detailed: { pieces: 621, shapes: 267, pages: 95, dims: [80.9, 17.8, 60.0], sqft: 36.0 },
      flat:     { pieces: 57, shapes: 23, pages: 10, dims: [34.5, 0.0, 36.0], sqft: 3.7 },
      slotted:  { pieces: 13, shapes: 8, pages: 13, dims: [41.0, 8.8, 36.0], sqft: 5.9 },
  } },
  { id: "trex", name: "T-Rex", group: "Animals", styles: {
      welded:   { pieces: 201, shapes: 92, pages: 34, dims: [57.4, 12.3, 36.0], sqft: 16.2 },
      detailed: { pieces: 583, shapes: 296, pages: 102, dims: [107.5, 28.0, 60.0], sqft: 44.2 },
      flat:     { pieces: 44, shapes: 30, pages: 12, dims: [43.2, 0.0, 36.0], sqft: 3.4 },
      slotted:  { pieces: 35, shapes: 17, pages: 23, dims: [57.4, 12.3, 36.0], sqft: 8.7 },
  } },
  { id: "saguaro", name: "Saguaro Cactus", group: "Plants", styles: {
      welded:   { pieces: 187, shapes: 19, pages: 9, dims: [27.2, 10.8, 48.0], sqft: 22.7 },
      flat:     { pieces: 60, shapes: 15, pages: 7, dims: [32.0, 0.0, 48.0], sqft: 4.8 },
      slotted:  { pieces: 20, shapes: 9, pages: 33, dims: [27.2, 10.8, 48.0], sqft: 27.8 },
  } },
  { id: "modern-supercar", name: "Modern Supercar", group: "Cars", styles: {
      welded:   { pieces: 86, shapes: 26, pages: 11, dims: [18.0, 7.2, 4.7], sqft: 2.0 },
      flat:     { pieces: 35, shapes: 23, pages: 10, dims: [18.0, 0.0, 4.9], sqft: 0.4 },
      slotted:  { pieces: 14, shapes: 10, pages: 7, dims: [18.0, 7.2, 4.7], sqft: 2.0 },
  } },
  { id: "90s-supercar", name: "90s Supercar", group: "Cars", styles: {
      welded:   { pieces: 89, shapes: 28, pages: 12, dims: [18.0, 7.0, 4.5], sqft: 1.8 },
      flat:     { pieces: 41, shapes: 27, pages: 11, dims: [18.0, 0.0, 4.5], sqft: 0.4 },
      slotted:  { pieces: 17, shapes: 12, pages: 8, dims: [18.0, 7.0, 4.5], sqft: 1.7 },
  } },
  { id: "80s-supercar", name: "80s Supercar", group: "Cars", styles: {
      welded:   { pieces: 89, shapes: 26, pages: 11, dims: [18.0, 7.6, 4.5], sqft: 2.0 },
      flat:     { pieces: 34, shapes: 22, pages: 10, dims: [18.0, 0.0, 4.5], sqft: 0.3 },
      slotted:  { pieces: 14, shapes: 10, pages: 8, dims: [18.0, 7.6, 4.5], sqft: 1.8 },
  } },
];
