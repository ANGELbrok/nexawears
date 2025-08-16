import React from 'react';
import { X } from 'lucide-react';

const SizeGuideModal = ({ onClose }) => {
  const sizeData = [
    { size: 'XS', chest: '86-91', waist: '71-76', length: '68' },
    { size: 'S', chest: '91-96', waist: '76-81', length: '70' },
    { size: 'M', chest: '96-101', waist: '81-86', length: '72' },
    { size: 'L', chest: '101-106', waist: '86-91', length: '74' },
    { size: 'XL', chest: '106-111', waist: '91-96', length: '76' },
    { size: 'XXL', chest: '111-116', waist: '96-101', length: '78' },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">Size Guide</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* How to Measure */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">How to Measure</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">📏</span>
                </div>
                <h4 className="font-medium text-gray-900">Chest</h4>
                <p className="text-sm text-gray-600">Measure around the fullest part of your chest</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">📐</span>
                </div>
                <h4 className="font-medium text-gray-900">Waist</h4>
                <p className="text-sm text-gray-600">Measure around your natural waistline</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">📏</span>
                </div>
                <h4 className="font-medium text-gray-900">Length</h4>
                <p className="text-sm text-gray-600">From shoulder to bottom hem</p>
              </div>
            </div>
          </div>

          {/* Size Chart */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Size Chart (cm)</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Size</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Chest</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Waist</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Length</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeData.map((row) => (
                    <tr key={row.size} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 font-medium">{row.size}</td>
                      <td className="border border-gray-300 px-4 py-3">{row.chest}</td>
                      <td className="border border-gray-300 px-4 py-3">{row.waist}</td>
                      <td className="border border-gray-300 px-4 py-3">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Fit Guide */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Fit Guide</h3>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-blue-800 text-sm mb-2">
                <strong>Still unsure about sizing?</strong>
              </p>
              <p className="text-blue-700 text-sm">
                Our garments are designed for a comfortable, modern fit. If you're between sizes, 
                we recommend sizing up for a more relaxed fit or sizing down for a more fitted look.
              </p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="border-t pt-4">
            <p className="text-gray-600 text-sm">
              Need help with sizing? Contact our customer service team at{' '}
              <a href="mailto:help@nexawears.com" className="text-blue-500 hover:text-blue-600">
                help@nexawears.com
              </a>
              {' '}or WhatsApp us at{' '}
              <a href="https://wa.me/919876543210" className="text-blue-500 hover:text-blue-600">
                +91 98765 43210
              </a>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t p-6">
          <button
            onClick={onClose}
            className="w-full bg-gray-900 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-500 transition-colors"
          >
            Got it, thanks!
          </button>
        </div>
      </div>
    </div>
  );
};

export default SizeGuideModal;