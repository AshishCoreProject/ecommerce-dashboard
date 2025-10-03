const Modal = (setIsModalOpen:any) => {
    
return(
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
      {/* Modal Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Edit profile</h2>
        <button
          onClick={() => setIsModalOpen(false)}
          className="text-gray-500 hover:text-gray-700"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Modal Content */}
      <div className="space-y-4">
        <p className="text-gray-600 text-sm">
          These details could be publicly available. Do not use your personal information.
        </p>

        <div>
          <label className="block text-sm font-medium text-gray-700">Store name</label>
          <input
            type="text"
            defaultValue="My Store"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">Appears on your website</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Store email</label>
          <input
            type="email"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            Receives messages about your store. For sender email, go to{' '}
            <a href="#" className="text-blue-600 underline">notification settings</a>.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Store phone</label>
          <input
            type="tel"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Modal Footer */}
      <div className="flex justify-end space-x-3 mt-6">
        <button
          onClick={() => setIsModalOpen(false)}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
        >
          Cancel
        </button>
        <button
          onClick={() => setIsModalOpen(false)} // You can add save logic here
          className="px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800"
        >
          Save
        </button>
      </div>
    </div>
  </div>
)
}
export default Modal;