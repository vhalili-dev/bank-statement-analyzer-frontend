
import { useState } from "react";
import { uploadTransaction } from "../services/api";

function UploadStatement() {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleUpload = async () => {

  }

  const handleUploadTransaction = async () => {

    try {
      const result = await uploadTransaction(selectedFile);
      setMessage(
        `Successfulle processed ${result.successfulTransactions} transactions.`
      );
      if (result.errors?.length > 0) {
        setError(result.errors.join('\n'));
      }
    } catch (err) {
      console.log('ERROR:', err);
      console.log('RESPONSE:', err.response);
      console.log('STATUS:', err.response?.status);
      console.log('DATA:', err.response?.data);

      setError('Upload failed. Please try again.');
      setError(
        err.response?.data?.message || 'Upload Failed.'
      )
    }
  }
  const [selectedFile, setSelectedFile] = useState(null);
  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      setSelectedFile(file);
    }
  }


  return (
    <div>
      <h2 className="mb-2">Upload Statement</h2>

      <p className="text-muted">
        Upload your bank statement in CSV format.
      </p>

      <div className="card border-0 shadow-sm mt-4">
        <div className="card-body">
          <h5>Select CSV File</h5>

          <input
            type="file"
            className="form-control mt-3"
            accept=".csv"
            onChange={handleFileChange}
          />

          <button className="btn btn-primary mt-3"
            onClick={handleUploadTransaction}>
            Upload Statement
          </button>

          {message && (
            <div className="alert alert-success mt-3">
              {message}
            </div>
          )}
          {error && (
            <div className="alert alert-danger mt-3">
              {error}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default UploadStatement;
