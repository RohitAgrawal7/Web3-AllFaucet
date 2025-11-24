

const Footer = () => {
  return (
   <footer className="row-start-3 flex flex-wrap gap-4 sm:gap-6 items-center justify-center py-12 px-4">
  {/* <!-- Company Credit -->? */}
  <a 
    href="https://www.adtoken.co/" 
    target="_blank" 
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 text-sm sm:text-base opacity-75 hover:opacity-100 transition-opacity duration-200 hover:underline hover:underline-offset-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
    aria-label="Visit n1stake website"
  >
    <span>with</span> 
    <span aria-hidden="true">❤️</span> 
    <span>by AdToken</span>
  </a>
    
  {/* <!-- Mail Support --> */}
  <a 
    href="mailto:admin@adtoken.com" 
    target="_blank" 
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg transition-all duration-200 text-sm sm:text-base shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
    aria-label="Join our Discord support server"
  >
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round" 
      className="lucide lucide-message-circle h-4 w-4"
      aria-hidden="true"
    >
      <title>Discord Icon</title>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
    </svg>
    <span>Support</span>
  </a>
</footer>
  )
}

export default Footer