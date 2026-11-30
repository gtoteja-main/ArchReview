import React, { useState } from 'react';

const SAMPLE_FILENAME = 'SD-23_Candidate_Screening_Assistant.docx';

export default function UploadPanel({ busy, onSubmit }) {
  const [source, setSource] = useState('upload');

  async function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (source === 'sample') {
      const response = await fetch(`/${SAMPLE_FILENAME}`);
      const blob = await response.blob();
      data.set('document', new File([blob], SAMPLE_FILENAME, { type: blob.type }));
    }
    onSubmit(data);
  }

  return (
    <form className="review-form review-card" onSubmit={handleSubmit}>
      <fieldset style={{ border: 'none', padding: 0, margin: '0 0 0.5rem' }}>
        <legend style={{ fontWeight: 600, marginBottom: '0.4rem' }}>Design document</legend>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginRight: '1.5rem' }}>
          <input type="radio" name="_source" value="upload" checked={source === 'upload'} onChange={() => setSource('upload')} />
          Upload a file
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <input type="radio" name="_source" value="sample" checked={source === 'sample'} onChange={() => setSource('sample')} />
          Use sample ({SAMPLE_FILENAME})
        </label>
      </fieldset>
      {source === 'upload' && (
        <>
          <input name="document" type="file" accept=".docx,.pdf" required />
          <p className="field-hint">Text-based PDF or Word, up to 10 MB. Extracted text is sent to OpenAI.</p>
        </>
      )}
      {source === 'sample' && (
        <p className="field-hint">The sample candidate screening design will be submitted for review.</p>
      )}
      <div className="review-fields">
        <label>Document type
          <select name="document_type">
            <option value="solution_design">Solution design</option>
            <option value="architecture_decision">Architecture decision</option>
          </select>
        </label>
        <label>Declared risk tier
          <select name="declared_tier">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label>Standards effective on (optional)
          <input type="date" name="as_of" />
        </label>
      </div>
      <button className="primary-link" disabled={busy}>Start review</button>
    </form>
  );
}
