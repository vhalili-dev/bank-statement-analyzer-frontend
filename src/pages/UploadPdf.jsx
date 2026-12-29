
import { useState } from 'react';
import { convertPdfToCsv } from '../services/api.js'

function UploadPdf() {
    const handleConvert = async () => {
        const csvBlob = await convertPdfToCsv(selectedFile);

        const url = URL.createObjectURL(csvBlob);
        const link = document.createElement('a');

        link.href = url;
        link.download = 'bank-statement.csv';

        document.body.appendChild(link);
        link.click();


        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        const csvText = await csvBlob.text();
        console.log(csvBlob);
        console.log(csvText);
    };

    const [selectedFile, setSelectedFile] = useState(null);

    const handleFileChange = (event) => {
        const file = event.target.files[0];

        if (file) {
            setSelectedFile(file);
        }
    };

    return (
        <div className="container-fluid p-4">

            {/* Page Header */}
            <div className="mb-4">
                <h2 className="fw-bold">Upload Statement</h2>
                <p className="text-muted">
                    Upload your bank statement and convert it into CSV.
                </p>
            </div>

            {/* Upload Card */}
            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">

                    <h5 className="fw-bold mb-3">
                        Upload your PDF
                    </h5>

                    <div className="border border-2 border-dashed rounded p-5 text-center">

                        <div className="mb-3">
                            <i className="bi bi-file-earmark-pdf fs-1 text-danger"></i>
                        </div>

                        <h5>Select your bank statement</h5>

                        <p className="text-muted">
                            Choose a PDF file from your computer.
                        </p>

                        <input
                            type="file"
                            accept=".pdf,application/pdf"
                            className="form-control w-75 mx-auto"
                            onChange={handleFileChange}
                        />

                    </div>

                    {/* Selected File */}
                    {selectedFile && (
                        <div className="alert alert-light border mt-3">
                            <strong>Selected file:</strong>
                            <div>{selectedFile.name}</div>
                        </div>
                    )}

                    {/* Convert Button */}
                    <div className="mt-4">
                        <button
                            className="btn btn-primary px-4"
                            onClick={handleConvert}
                            disabled={!selectedFile}

                        >
                            Convert to CSV
                        </button>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default UploadPdf;
