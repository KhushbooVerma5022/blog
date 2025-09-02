import { FiFeather, FiArrowRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('Usertoken');
  const name = localStorage.getItem('name');

  const handleAuthAction = () => {
    if (token) {
      navigate('/user/dashboard');
    } else {
      navigate('/user/login');
    }
  };

  return (
    <nav className="bg-white fixed top-0 left-0 w-full z-50 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-32">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center space-x-3">
            <FiFeather className="text-violet-700 text-3xl hover:text-violet-800 transition-colors" />
            <button
              className="text-2xl sm:text-3xl font-extrabold cursor-pointer text-violet-900 tracking-wide focus:outline-none hover:text-violet-800 transition-colors"
              onClick={() => navigate('/')}
            >
              Blogify
            </button>
          </div>

          <div className="flex items-center space-x-3">
            {name && (
              <h1 className="hidden sm:block text-lg font-bold text-gray-800">
                Welcome, <span className="text-violet-600">{name}</span>
              </h1>
            )}

            <button
              className="flex items-center gap-2 bg-violet-600 text-white font-semibold py-2 px-4 border border-violet-700 rounded-full hover:bg-violet-700 hover:border-violet-800 hover:shadow-lg transform hover:scale-105 transition duration-200 text-sm sm:text-base"
              onClick={handleAuthAction}
            >
              {token ? (
                <>
                  Dashboard <FiArrowRight className="text-lg" />
                </>
              ) : (
                "Login"
              )}
            </button>
          </div>
        </div>


      </div>
    </nav>
  );
}

export default Navbar;
