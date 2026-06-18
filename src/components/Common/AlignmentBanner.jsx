/**
 * Reusable alignment banner displaying how a feature maps to the three
 * core challenge objectives: Understand, Track, and Reduce carbon footprint.
 *
 * @module AlignmentBanner
 * @challenge-objective UNDERSTAND — Shows contextual explanation of carbon understanding.
 * @challenge-objective TRACK — Shows how the feature contributes to footprint tracking.
 * @challenge-objective REDUCE — Shows how the feature helps reduce emissions.
 *
 * @param {object} props
 * @param {string} props.understand - Description of how this feature helps understand carbon footprint.
 * @param {string} props.track - Description of how this feature helps track carbon footprint.
 * @param {string} props.reduce - Description of how this feature helps reduce carbon footprint.
 * @returns {React.ReactElement} Styled alignment banner.
 */
export function AlignmentBanner({ understand, track, reduce }) {
  return (
    <div className="sustainability-alignment-banner">
      <div>
        <h4>How this helps:</h4>
        <p>
          <strong>Understand:</strong> {understand}<br />
          <strong>Track:</strong> {track}<br />
          <strong>Reduce:</strong> {reduce}
        </p>
      </div>
    </div>
  );
}
export default AlignmentBanner;
