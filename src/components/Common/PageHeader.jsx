/**
 * Reusable page title and subtitle header section.
 * Provides consistent heading hierarchy (h2 + subtitle) across all tab panels.
 *
 * @param {object} props
 * @param {string} props.title - Main page heading text.
 * @param {string} props.subtitle - Descriptive subtitle text.
 * @returns {React.ReactElement} Page title section element.
 */
export function PageHeader({ title, subtitle }) {
  return (
    <div className="page-title-section">
      <h2 className="page-title">{title}</h2>
      <p className="page-subtitle">{subtitle}</p>
    </div>
  );
}
export default PageHeader;
