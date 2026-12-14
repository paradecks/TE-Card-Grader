# Scanner Integration — Test Plan and Status

## Added workflow

The collector workbench now includes an eight-point image marking flow:

1. Outer top-left, top-right, bottom-right, bottom-left.
2. Inner image-window top-left, top-right, bottom-right, bottom-left.
3. Calculate horizontal and vertical border shares.
4. Populate the existing report measurement fields and switch to Report Studio.

Numeric measurement entry remains available. The uploaded image is read as a browser data URL and is not sent to a server by this static application.

## Calculation

For each border, the implementation measures the perpendicular distance from the midpoint of the corresponding inner edge to the line defined by the corresponding outer edge. This avoids mixing horizontal border width with vertical offset (and vice versa).

- Horizontal share: left / (left + right), right / (left + right)
- Vertical share: top / (top + bottom), bottom / (top + bottom)

These are image-plane distances. The tool does not perform perspective correction, automatic edge detection, physical-unit calibration, or professional grade prediction.

## Manual verification checklist

- [ ] Upload a clear front-facing image.
- [ ] Mark all eight points and confirm progress/step instructions.
- [ ] Undo the last point and confirm the next prompt returns.
- [ ] Reset points and confirm the image remains available.
- [ ] Confirm calculation is disabled until all eight points are marked.
- [ ] Confirm calculated values populate all four report measurement fields.
- [ ] Confirm ratios update and appear in the report summary.
- [ ] Confirm image and record remain local to the browser.
- [ ] Test pointer interaction on desktop and touch devices.
- [ ] Test a strongly off-center sample and a centered sample.

Automated source checks do not replace this manual browser/device verification.
