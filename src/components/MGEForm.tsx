import React, { useState } from 'react';
import { Award, Trophy, Star, Shield, Calendar, Users } from 'lucide-react';
import emailjs from '@emailjs/browser';

const MGEForm: React.FC = () => {
  const [formData, setFormData] = useState({
    governorName: '',
    governorId: '',
    power: '',
    kills: '',
    deads: '',
    kvkParticipation: '',
    discord: '',
    preferredCommander: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await emailjs.send(
        'default_service',  // Your EmailJS service ID
        'template_mge',     // Your EmailJS template ID
        {
          to_email: 'p.adrians@yahoo.com',
          governor_name: formData.governorName,
          governor_id: formData.governorId,
          power: formData.power,
          kills: formData.kills,
          deads: formData.deads,
          kvk_participation: formData.kvkParticipation,
          discord: formData.discord,
          preferred_commander: formData.preferredCommander
        },
        'YOUR_PUBLIC_KEY'  // Your EmailJS public key
      );
      
      alert('Registration submitted successfully!');
      setFormData({
        governorName: '',
        governorId: '',
        power: '',
        kills: '',
        deads: '',
        kvkParticipation: '',
        discord: '',
        preferredCommander: ''
      });
    } catch (error) {
      console.error('Failed to send email:', error);
      alert('Failed to submit registration. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section 
      id="mge" 
      className="py-24 bg-slate-900 relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.95)), url('https://w0.peakpx.com/wallpaper/919/279/HD-wallpaper-video-game-rise-of-kingdoms.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="container max-w-6xl mx-auto px-4">
        <div className="flex flex-col items-center mb-16">
          <div className="inline-flex items-center justify-center mb-4">
            <Award className="text-yellow-500 h-12 w-12 mr-3" />
            <h2 className="text-4xl font-bold text-white">MGE Registration</h2>
          </div>
          <div className="h-1 w-32 bg-purple-600 rounded-full mb-8"></div>
          <p className="text-gray-400 text-center max-w-2xl text-lg">
            Register for the upcoming Mightiest Governor Event. Show your strength and compete for glory!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-sm rounded-xl p-8 shadow-xl border border-slate-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Trophy className="text-yellow-500 h-6 w-6" />
                  <h3 className="text-xl font-bold text-white">Event Details</h3>
                </div>
                <div className="space-y-3 text-gray-300">
                  <div className="flex items-center gap-2">
                    <Calendar className="text-purple-400 h-5 w-5" />
                    <span>Starts: May 25th, 2025</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="text-purple-400 h-5 w-5" />
                    <span>Commander: Leonidas I</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="text-purple-400 h-5 w-5" />
                    <span>Rewards: Sculptures & Speed-ups</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Users className="text-yellow-500 h-6 w-6" />
                  <h3 className="text-xl font-bold text-white">Requirements</h3>
                </div>
                <div className="space-y-3 text-gray-300">
                  <p>• Minimum 25M power</p>
                  <p>• Active KvK participation</p>
                  <p>• Discord communication</p>
                  <p>• Kingdom rules compliance</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 mb-2">Governor Name</label>
                  <input
                    type="text"
                    name="governorName"
                    value={formData.governorName}
                    onChange={handleChange}
                    className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Governor ID</label>
                  <input
                    type="text"
                    name="governorId"
                    value={formData.governorId}
                    onChange={handleChange}
                    className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Power</label>
                  <input
                    type="text"
                    name="power"
                    value={formData.power}
                    onChange={handleChange}
                    className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Kill Points</label>
                  <input
                    type="text"
                    name="kills"
                    value={formData.kills}
                    onChange={handleChange}
                    className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Deads</label>
                  <input
                    type="text"
                    name="deads"
                    value={formData.deads}
                    onChange={handleChange}
                    className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">KvK Participation</label>
                  <select
                    name="kvkParticipation"
                    value={formData.kvkParticipation}
                    onChange={handleChange}
                    className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    required
                  >
                    <option value="">Select...</option>
                    <option value="active">Active Fighter</option>
                    <option value="support">Support Role</option>
                    <option value="casual">Casual Player</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Discord Tag</label>
                  <input
                    type="text"
                    name="discord"
                    value={formData.discord}
                    onChange={handleChange}
                    className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Preferred Commander</label>
                  <input
                    type="text"
                    name="preferredCommander"
                    value={formData.preferredCommander}
                    onChange={handleChange}
                    className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-center mt-8">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3"
                >
                  <Award className="h-6 w-6" />
                  <span>Submit Registration</span>
                  <Trophy className="h-6 w-6 text-yellow-500" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      
      <div className="absolute top-1/4 -left-12 w-48 h-48 rounded-full bg-purple-600/10 blur-3xl"></div>
      <div className="absolute bottom-1/3 -right-12 w-48 h-48 rounded-full bg-yellow-500/10 blur-3xl"></div>
    </section>
  );
};

export default MGEForm;