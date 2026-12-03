import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Cpu,
  HeartHandshake,
  Leaf,
  MapPin,
  Plus,
  Recycle,
  Repeat,
  Truck,
  Users,
} from 'lucide-react';
import AnimatedNumber from '../components/AnimatedNumber';
import { EWASTE_PARTNERS, KABADIWALA_PARTNERS } from '../data/ecoStoreData';

const DRIVE_TAGS = ['E-Waste Drop-Off', 'Book & Toy Swap', 'Cloth-Bag Drive', 'Repair & Donate'];

export default function CommunityDrivesModule({
  facility,
  metrics,
  communityState,
  onAddBooking,
  onToggleBookingStatus,
  onToggleDriveRsvp,
  onAddDrivePost,
  onLogCompostBatch,
}) {
  const [bookingMode, setBookingMode] = useState('kabadiwala');
  const activePartners = bookingMode === 'kabadiwala' ? KABADIWALA_PARTNERS : EWASTE_PARTNERS;
  const [selectedPartner, setSelectedPartner] = useState(KABADIWALA_PARTNERS[0].name);
  const [itemsSummary, setItemsSummary] = useState('');
  const [pickupDate, setPickupDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  });

  // Compost quick log
  const [compostKg, setCompostKg] = useState('18');

  // New Swap / Repair / Donate post
  const [showPostForm, setShowPostForm] = useState(false);
  const [postTag, setPostTag] = useState('Repair & Donate');
  const [postTitle, setPostTitle] = useState('');
  const [postSchedule, setPostSchedule] = useState('This Sunday • 11:00 AM');
  const [postDetails, setPostDetails] = useState('');

  const handleModeSwitch = (mode) => {
    setBookingMode(mode);
    const list = mode === 'kabadiwala' ? KABADIWALA_PARTNERS : EWASTE_PARTNERS;
    setSelectedPartner(list[0].name);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const defaultItems =
      bookingMode === 'kabadiwala'
        ? '14 kg newspapers, cartons & clean PET bottles'
        : '2 old phones, 4 USB cables & 1 broken toaster';
    onAddBooking({
      mode: bookingMode,
      partnerName: selectedPartner,
      itemsSummary: itemsSummary.trim() || defaultItems,
      pickupDate,
    });
    setItemsSummary('');
  };

  const handleCompostSubmit = (e) => {
    e.preventDefault();
    const kg = parseFloat(compostKg);
    if (!kg || kg <= 0) return;
    onLogCompostBatch(kg);
    setCompostKg('15');
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!postTitle.trim()) return;
    onAddDrivePost({
      tag: postTag,
      title: postTitle.trim(),
      organizer: `${facility.shortName} Resident`,
      schedule: postSchedule.trim() || 'Upcoming Weekend',
      details:
        postDetails.trim() ||
        'Drop usable items at the clubhouse desk for repair, neighbor swap, or staff donation.',
    });
    setPostTitle('');
    setPostDetails('');
    setShowPostForm(false);
  };

  const compostOutputKg = Math.round(metrics.wetKg * 0.25);

  return (
    <div className="space-y-6">
      {/* 1. Local Kabadiwala & Authorized E-Waste Booking + Society On-Site Composting */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 7 Cols: Kabadiwala & E-Waste Booking */}
        <div className="pop-card bg-white p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black pb-4">
            <div>
              <h2 className="font-display text-lg font-extrabold text-black">
                Local Kabadiwala &amp; Authorized E-Waste Hub
              </h2>
              <p className="text-xs font-semibold text-slate-600">
                Delhi NCR &amp; Ghaziabad doorstep scrap &amp; toxic e-waste pickups
              </p>
            </div>

            {/* Mode Toggle */}
            <div className="flex rounded-xl border-2 border-black bg-[#ECFEFF] p-1">
              <button
                type="button"
                onClick={() => handleModeSwitch('kabadiwala')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                  bookingMode === 'kabadiwala'
                    ? 'border border-black bg-[#FDE047] text-black shadow-pop-sm'
                    : 'text-slate-700'
                }`}
              >
                <Recycle className="h-3.5 w-3.5" />
                Local Kabadiwala
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch('ewaste')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                  bookingMode === 'ewaste'
                    ? 'border border-black bg-[#67E8F9] text-black shadow-pop-sm'
                    : 'text-slate-700'
                }`}
              >
                <Cpu className="h-3.5 w-3.5" />
                NCR E-Waste Recycler
              </button>
            </div>
          </div>

          {/* Partner Cards */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {activePartners.map((partner) => {
              const selected = selectedPartner === partner.name;
              return (
                <button
                  key={partner.id}
                  type="button"
                  onClick={() => setSelectedPartner(partner.name)}
                  className={`rounded-xl border-2 border-black p-3.5 text-left transition ${
                    selected ? 'bg-[#FEF9C3] shadow-pop-sm' : 'bg-[#F8FAFC] hover:bg-[#ECFEFF]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display text-xs font-extrabold text-black">
                      {partner.name}
                    </span>
                    {selected && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#065F46]" />}
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-[11px] font-bold text-slate-700">
                    <MapPin className="h-3 w-3 shrink-0" />
                    {partner.area}
                  </p>
                  <p className="mt-1.5 text-[11px] font-medium text-slate-700">
                    {partner.materials}
                  </p>
                  <div className="mt-2 inline-block rounded border border-black bg-white px-2 py-0.5 text-[10px] font-extrabold text-black">
                    {partner.rateSummary || partner.certification}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Booking Form */}
          <form onSubmit={handleBookingSubmit} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <input
                type="text"
                value={itemsSummary}
                onChange={(e) => setItemsSummary(e.target.value)}
                placeholder={
                  bookingMode === 'kabadiwala'
                    ? 'Items (e.g., 15 kg newspapers, cartons)...'
                    : 'Items (e.g., old phone, chargers, LEDs)...'
                }
                className="pop-input"
              />
            </div>
            <div className="sm:col-span-3">
              <input
                type="date"
                required
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="pop-input"
              />
            </div>
            <div className="sm:col-span-3">
              <button type="submit" className="pop-btn w-full bg-[#FB923C] px-3 py-2.5 text-xs">
                <Truck className="h-3.5 w-3.5" />
                Book Pickup
              </button>
            </div>
          </form>

          {/* Scheduled Bookings */}
          <div className="mt-4 space-y-2 border-t-2 border-black pt-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              Scheduled Pickups ({communityState.bookings.length})
            </p>
            {communityState.bookings.map((b) => (
              <div
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-black bg-[#F0FDFA] px-3.5 py-2.5 text-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded border border-black bg-white px-1.5 py-0.5 text-[10px] font-extrabold">
                      {b.mode === 'ewaste' ? 'E-WASTE' : 'KABADI'}
                    </span>
                    <span className="font-extrabold text-black">{b.partnerName}</span>
                    <span className="font-semibold text-slate-600">• {b.pickupDate}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-700">{b.itemsSummary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleBookingStatus(b.id)}
                  className={`rounded-full border border-black px-2.5 py-1 text-[11px] font-extrabold ${
                    b.status === 'Collected'
                      ? 'bg-[#10B981] text-white'
                      : 'bg-[#FEF08A] text-black hover:bg-[#67E8F9]'
                  }`}
                >
                  {b.status === 'Collected' ? 'Collected ✓' : `${b.status} (Mark Done)`}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right 5 Cols: Society On-Site Composting Tracker */}
        <div className="pop-card flex flex-col justify-between bg-[#D1FAE5] p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b-2 border-black pb-3">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full border border-black bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#065F46]">
                  <Leaf className="h-3 w-3" />
                  Zero-Haul Wet Treatment
                </span>
                <h3 className="font-display mt-1.5 text-lg font-extrabold text-black">
                  Society On-Site Composting Tracker
                </h3>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border-2 border-black bg-white p-3.5 shadow-pop-sm">
                <p className="text-[11px] font-bold text-slate-600">Wet Waste Composted</p>
                <p className="font-display mt-1 text-2xl font-extrabold text-black">
                  <AnimatedNumber value={metrics.wetKg} suffix=" kg" />
                </p>
                <p className="mt-0.5 text-[11px] font-bold text-[#065F46]">
                  Kept off municipal trucks
                </p>
              </div>

              <div className="rounded-xl border-2 border-black bg-[#FEF08A] p-3.5 shadow-pop-sm">
                <p className="text-[11px] font-bold text-slate-800">Garden Compost Yield</p>
                <p className="font-display mt-1 text-2xl font-extrabold text-black">
                  <AnimatedNumber value={compostOutputKg} suffix=" kg" />
                </p>
                <p className="mt-0.5 text-[11px] font-bold text-slate-800">
                  ~25% organic manure
                </p>
              </div>
            </div>

            <div className="mt-3 rounded-xl border-2 border-black bg-white p-3.5 text-xs">
              <div className="flex justify-between font-bold">
                <span>Active Society Units</span>
                <span className="text-[#065F46]">Aerobic Pit A &amp; B (Normal Temp)</span>
              </div>
              <div className="mt-2 flex justify-between font-bold">
                <span>Methane Avoided</span>
                <span>{Math.round(metrics.wetKg * 0.8)} kg CO₂e saved</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleCompostSubmit} className="mt-4 border-t-2 border-black pt-4">
            <label className="mb-1.5 block text-xs font-extrabold uppercase text-black">
              Log Today&apos;s On-Site Compost Batch (kg)
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                min="1"
                step="0.5"
                required
                value={compostKg}
                onChange={(e) => setCompostKg(e.target.value)}
                className="pop-input font-display font-extrabold"
              />
              <button type="submit" className="pop-btn shrink-0 bg-[#FDE047] px-4 py-2 text-xs">
                <Plus className="h-3.5 w-3.5" />
                Add Batch
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 2. Swap, Repair & Donate Board */}
      <div className="pop-card bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black bg-[#FFEDD5] px-2.5 py-0.5 text-[11px] font-extrabold text-black">
              <HeartHandshake className="h-3.5 w-3.5" />
              Neighborhood Circular Action
            </span>
            <h3 className="font-display mt-1.5 text-lg font-extrabold text-black">
              Swap, Repair &amp; Donate Board
            </h3>
            <p className="text-xs font-semibold text-slate-600">
              Join society E-Waste Drop-Offs, Book &amp; Toy Swaps, Cloth-Bag Drives, or list usable items for repair &amp; donation.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowPostForm((s) => !s)}
            className="pop-btn bg-[#67E8F9] px-4 py-2 text-xs"
          >
            <Plus className="h-4 w-4" />
            {showPostForm ? 'Cancel' : 'Post Drive / Donate Item'}
          </button>
        </div>

        {/* Post Form */}
        {showPostForm && (
          <form
            onSubmit={handleCreatePost}
            className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border-2 border-black bg-[#FEF9C3] p-4 sm:grid-cols-12"
          >
            <div className="sm:col-span-3">
              <select
                value={postTag}
                onChange={(e) => setPostTag(e.target.value)}
                className="pop-input font-bold"
              >
                {DRIVE_TAGS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-5">
              <input
                type="text"
                required
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                placeholder="Title (e.g., Study Table & Storybooks for Donation)..."
                className="pop-input"
              />
            </div>
            <div className="sm:col-span-4">
              <input
                type="text"
                value={postSchedule}
                onChange={(e) => setPostSchedule(e.target.value)}
                placeholder="Day & time or tower pickup..."
                className="pop-input"
              />
            </div>
            <div className="sm:col-span-9">
              <input
                type="text"
                value={postDetails}
                onChange={(e) => setPostDetails(e.target.value)}
                placeholder="Details (condition, repair note, or donation recipient)..."
                className="pop-input"
              />
            </div>
            <div className="sm:col-span-3">
              <button type="submit" className="pop-btn w-full bg-[#FB923C] px-4 py-2.5 text-xs">
                Publish to Board
              </button>
            </div>
          </form>
        )}

        {/* Drives & Listings Grid */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {communityState.drives.map((drive) => (
            <motion.div
              key={drive.id}
              layout
              className="flex flex-col justify-between rounded-2xl border-2 border-black bg-[#ECFEFF] p-4 shadow-pop-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-black bg-[#FDE047] px-2.5 py-0.5 text-[11px] font-extrabold text-black">
                    <Repeat className="h-3 w-3" />
                    {drive.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-700">
                    <Users className="h-3.5 w-3.5" />
                    {drive.rsvps} RSVP&apos;d
                  </span>
                </div>
                <h4 className="font-display mt-2.5 text-base font-extrabold text-black">
                  {drive.title}
                </h4>
                <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[#0E7490]">
                  <Calendar className="h-3.5 w-3.5" />
                  {drive.schedule} • {drive.organizer}
                </p>
                <p className="mt-2 text-xs font-medium leading-relaxed text-slate-800">
                  {drive.details}
                </p>
              </div>

              <div className="mt-4 border-t border-black/20 pt-3">
                <button
                  type="button"
                  onClick={() => onToggleDriveRsvp(drive.id)}
                  className={`pop-btn w-full px-3 py-2 text-xs ${
                    drive.joined ? 'bg-[#10B981] text-white' : 'bg-white'
                  }`}
                >
                  {drive.joined ? 'Joined / Going ✓' : 'RSVP / Volunteer'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
