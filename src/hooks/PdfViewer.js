import React from "react";
import { useLocation } from "react-router-dom";
import { getImgBaseURL } from "../constant/urlHelper";
import { toast } from "react-toastify";

const PdfViewer = () => {
  const location = useLocation();
  const { result } = location.state || {};
  const pdfPath = result?.pdfPath;
  const qrcode = result?.qrcode;

  const handleDownloadPdf = () => {
    if (result?.pdfPath) {
      const pdfUrl = `${getImgBaseURL()}${pdfPath}`;
      window.open(pdfUrl, "_blank");
    } else {
      alert("PDF not available.");
    }
  };

  const handleShare = () => {
    const currentUrl = `${getImgBaseURL()}${pdfPath}`;
    navigator.clipboard
      .writeText(currentUrl)
      .then(() => {
        toast.success("Link has been successfully copied!");
      })
      .catch(() => {
        toast.error("Failed to copy the link!");
      });
  };

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <h1 className="text-2xl font-bold mb-4">Error</h1>
        <p>No PDF available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center p-4 md:p-12">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full shadow-md">
        <h1 className="text-2xl font-bold mb-4 text-start">
          {result.title || result.club || result.movieTitle}
        </h1>
        <div className="flex justify-between items-start">
          {/* Text Content */}
          <div className="md:space-y-2 space-y-1 w-1/2">
            {result.cinema && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">Cinema Hall: </span>
                {result.cinema}
              </p>
            )}
            {result.firstname && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">Name: </span>
                {result.firstname} {result.lastname}
              </p>
            )}
            {result.seat && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">Booked Seats: </span>
                {result.seat}
              </p>
            )}
            {result.section && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">Ticket section: </span>
                {result.section}
              </p>
            )}
            {result.city && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">City: </span>
                {result.city}
              </p>
            )}
            {result.noOfPerson && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">No. Of Tickets: </span>
                {result.noOfPerson}
              </p>
            )}
            {result.auditorium && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">Audi: </span>
                {result.auditorium}
              </p>
            )}
            {result.seats && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">Booked Seats: </span>
                {result.seats}
              </p>
            )}
            {result.time && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">Time: </span>
                {result.time}
              </p>
            )}
            {result.totalPrice && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">Price: </span>
                {result.totalPrice}
              </p>
            )}
            {result.startTime && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">Start Time: </span>
                {result.startTime}
              </p>
            )}
            {result.endTime && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">End Time: </span>
                {result.endTime}
              </p>
            )}
            {result.venue && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">Venue: </span>
                {result.venue}
              </p>
            )}
            {result.date && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">Date: </span>
                {result.date}
              </p>
            )}
            {result.showTime && (
              <p className="text-gray-800 text-xl">
                <span className="font-bold">Show Time: </span>
                {result.showTime}
              </p>
            )}
          </div>
          {/* QR Code */}
          {result.qrcode && (
            <div className="w-1/2 flex justify-end">
              <img src={qrcode} alt="QR Code" className="w-auto h-auto" />
            </div>
          )}
        </div>
        {/* Buttons */}
        <div className="flex justify-center gap-x-8 mt-6">
          <button
            onClick={handleDownloadPdf}
            className="px-8 py-3 bg-color-1 text-white font-semibold rounded-xl hover:bg-color-2"
          >
            Download The Tickets
          </button>
          <button
            onClick={handleShare}
            className="px-8 py-3 bg-color-1 text-white font-semibold rounded-xl hover:bg-color-2"
          >
            Share With Friends
          </button>
        </div>
      </div>
    </div>
  );
};

export default PdfViewer;
