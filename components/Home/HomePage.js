import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { 
  BookOpenIcon,
  AcademicCapIcon,
  UserGroupIcon,
  ChartBarIcon,
  CheckCircleIcon,
  StarIcon,
  ArrowRightIcon,
  ShieldCheckIcon,
  ClockIcon,
  DevicePhoneMobileIcon,
  CloudIcon,
  ChatBubbleLeftRightIcon,
  DocumentCheckIcon,
  BellIcon,
  LockClosedIcon,
  PlayIcon
} from '@heroicons/react/24/outline';

const HomePage = () => {
  const currentYear = new Date().getFullYear();
  const { user } = useAuth();
  const [platformStats, setPlatformStats] = useState({
    totalStudents: 0,
    activeCourses: 0,
    satisfactionRate: 0,
    uptime: 99.9,
    supportAvailability: '24/7',
    totalEnrollments: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlatformStats();
  }, []);

  const fetchPlatformStats = async () => {
    try {
      const response = await axios.get('/api/analytics/public');
      setPlatformStats(response.data);
    } catch (error) {
      console.error('Error fetching platform stats:', error);
      // Keep default values if fetch fails
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K+`;
    }
    return num.toString();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="ml-2 text-2xl font-bold text-gray-900">E-Learning</span>
            </div>
            
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-gray-700">Welcome, {user.firstName}!</span>
                  <Link to="/dashboard" className="btn btn-primary">
                    Go to Dashboard
                  </Link>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link to="/login" className="text-gray-700 hover:text-gray-900">
                    Sign In
                  </Link>
                  <Link to="/register" className="btn btn-primary">
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Master New Skills with<br />
                <span className="text-primary-200">E-Learning Platform</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-primary-100 leading-relaxed">
                Join thousands of students learning from industry experts. 
                Access high-quality courses, interactive content, and achieve your goals.
              </p>
              
              {!user && (
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Link to="/register" className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4 shadow-lg flex items-center justify-center">
                    Start Free Account
                    <ArrowRightIcon className="h-5 w-5 ml-2" />
                  </Link>
                </div>
              )}

              <div className="flex items-center space-x-8 text-primary-200">
                <div className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 mr-2" />
                  <span>Free for students</span>
                </div>
                <div className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 mr-2" />
                  <span>Instructor verification</span>
                </div>
              </div>
            </div>
            
            <div className="hidden lg:block">
              {/* Optional: Add hero image or illustration here */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
                <div className="text-center">
                  <PlayIcon className="h-24 w-24 mx-auto text-primary-300 mb-4" />
                  <p className="text-xl font-semibold">Learn Anything, Anytime</p>
                  <p className="text-primary-200 mt-2">1,000+ courses available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Add this to complete the page */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <UserGroupIcon className="h-12 w-12 mx-auto text-primary-600 mb-4" />
              <div className="text-3xl font-bold text-gray-900">
                {loading ? '...' : formatNumber(platformStats.totalStudents)}
              </div>
              <div className="text-gray-600 mt-2">Active Students</div>
            </div>
            <div className="text-center">
              <BookOpenIcon className="h-12 w-12 mx-auto text-primary-600 mb-4" />
              <div className="text-3xl font-bold text-gray-900">
                {loading ? '...' : formatNumber(platformStats.activeCourses)}
              </div>
              <div className="text-gray-600 mt-2">Available Courses</div>
            </div>
            <div className="text-center">
              <StarIcon className="h-12 w-12 mx-auto text-primary-600 mb-4" />
              <div className="text-3xl font-bold text-gray-900">
                {loading ? '...' : `${platformStats.satisfactionRate}%`}
              </div>
              <div className="text-gray-600 mt-2">Satisfaction Rate</div>
            </div>
            <div className="text-center">
              <CloudIcon className="h-12 w-12 mx-auto text-primary-600 mb-4" />
              <div className="text-3xl font-bold text-gray-900">
                {platformStats.uptime}%
              </div>
              <div className="text-gray-600 mt-2">Platform Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p>&copy; {currentYear} E-Learning Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;