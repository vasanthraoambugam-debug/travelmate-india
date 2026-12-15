import React, { useState } from 'react';
import { sampleReviews } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { Star, MessageSquare, CheckCircle2, User, Plus } from 'lucide-react';

export const ReviewsSection = () => {
  const { user } = useAuth();
  const [reviewsList, setReviewsList] = useState(sampleReviews);
  const [showModal, setShowModal] = useState(false);

  // New review form
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [travelerType, setTravelerType] = useState('Solo Traveler');

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const newRev = {
      id: 'rev-' + Date.now(),
      user: user ? user.name : 'Anonymous Traveler',
      location: 'India',
      type: travelerType,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      rating,
      date: 'Just now',
      comment,
      verified: true
    };

    setReviewsList([newRev, ...reviewsList]);
    setComment('');
    setShowModal(false);
  };

  return (
    <section className="py-12 bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto max-w-6xl px-4 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 uppercase tracking-widest mb-1">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Verified Traveler Feedback</span>
            </div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-slate-100">
              What Tourists Say About TravelMate India
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Real reviews and ratings from international pilgrims & family travelers visiting Tirupati.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-md active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviewsList.map((rev) => (
            <div key={rev.id} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(rev.rating) ? 'fill-amber-400' : 'text-slate-700'}`} />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-400">{rev.date}</span>
                </div>

                <p className="text-xs text-slate-200 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center gap-3">
                <img src={rev.avatar} alt={rev.user} className="w-9 h-9 rounded-full object-cover border border-slate-700" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <h4 className="font-bold text-xs text-slate-100 truncate">{rev.user}</h4>
                    {rev.verified && <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />}
                  </div>
                  <p className="text-[10px] text-slate-400">{rev.type} • {rev.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <h3 className="font-display font-bold text-lg text-slate-100">Write a Review</h3>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className={`text-xl ${rating >= star ? 'text-amber-400' : 'text-slate-700'}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Traveler Type</label>
                <select
                  value={travelerType}
                  onChange={(e) => setTravelerType(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-3 py-2 rounded-xl text-xs"
                >
                  <option value="Solo Pilgrim">Solo Pilgrim</option>
                  <option value="Family Trip">Family Trip</option>
                  <option value="International Traveler">International Traveler</option>
                  <option value="Budget Traveler">Budget Traveler</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Your Review / Experience</label>
                <textarea
                  required
                  rows="4"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience visiting Tirupati temples, hotels, or using TravelMate India..."
                  className="w-full bg-slate-800 border border-slate-700 text-slate-100 px-3 py-2 rounded-xl text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-slate-800 text-slate-300 font-bold py-2 rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2 rounded-xl text-xs"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
