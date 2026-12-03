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

  const [compostKg, setCompostKg] = useState('18');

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
        'Drop usable items at the clubhouse desk for repair, neighbor swap, or donation.',
    });
    setPostTitle('');
    setPostDetails('');
    setShowPostForm(false);
  };

  const compostOutputKg = Math.round(metrics.wetKg * 0.25);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Local Kabadiwala & E-Waste Booking */}
        <div className="pop-card p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E0F2FE] pb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                Local Kabadiwala &amp; NCR E-Waste Hub
              </h2>
              <p className="text-xs text-[#475569]">
                Delhi NCR &amp; Ghaziabad doorstep scrap and licensed e-waste pickups
              </p>
            </div>

            <div className="flex rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] p-1">
              <button
                type="button"
                onClick={() => handleModeSwitch('kabadiwala')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  bookingMode === 'kabadiwala'
                    ? 'bg-[#06B6D4] text-white'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <Recycle className="h-3.5 w-3.5" />
                Local Kabadiwala
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch('ewaste')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  bookingMode === 'ewaste'
                    ? 'bg-[#0EA5E9] text-white'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <Cpu className="h-3.5 w-3.5" />
                NCR E-Waste Recycler
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {activePartners.map((partner) => {
              const selected = selectedPartner === partner.name;
              return (
                <button
                  key={partner.id}
                  type="button"
                  onClick={() => setSelectedPartner(partner.name)}
                  className={`rounded-xl border p-3.5 text-left transition ${
                    selected
                      ? 'border-[#06B6D4] bg-[#ECFEFF]'
                      : 'border-[#E0F2FE] bg-[#F0F9FF] hover:border-[#BAE6FD]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display text-xs font-bold text-[#0F172A]">
                      {partner.name}
                    </span>
                    {selected && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#06B6D4]" />}
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-[#475569]">
                    <MapPin className="h-3 w-3 shrink-0 text-[#06B6D4]" />
                    {partner.area}
                  </p>
                  <p className="mt-1.5 text-[11px] text-[#475569]">{partner.materials}</p>
                  <span className="mt-2 inline-block rounded-full border border-[#BAE6FD] bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#0284C7]">
                    {partner.rateSummary || partner.certification}
                  </span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleBookingSubmit} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <input
                type="text"
                value={itemsSummary}
                onChange={(e) => setItemsSummary(e.target.value)}
                placeholder={
                  bookingMode === 'kabadiwala'
                    ? 'Items (e.g., 15 kg newspapers, cartons)...'
                    : 'Items (e.g., old phone, chargers)...'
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
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#06B6D4] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0EA5E9]"
              >
                <Truck className="h-3.5 w-3.5" />
                Book Pickup
              </button>
            </div>
          </form>

          <div className="mt-4 space-y-2 border-t border-[#E0F2FE] pt-3">
            <p className="text-xs font-semibold text-[#475569]">
              Scheduled Pickups ({communityState.bookings.length})
            </p>
            {communityState.bookings.map((b) => (
              <div
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E0F2FE] bg-[#F0F9FF] px-3.5 py-2.5 text-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-[#0284C7] border border-[#BAE6FD]">
                      {b.mode === 'ewaste' ? 'E-WASTE' : 'KABADI'}
                    </span>
                    <span className="font-bold text-[#0F172A]">{b.partnerName}</span>
                    <span className="text-[#475569]">• {b.pickupDate}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#475569]">{b.itemsSummary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleBookingStatus(b.id)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                    b.status === 'Collected'
                      ? 'border-[#06B6D4] bg-[#06B6D4] text-white'
                      : 'border-[#BAE6FD] bg-white text-[#0284C7] hover:bg-[#ECFEFF]'
                  }`}
                >
                  {b.status === 'Collected' ? 'Collected ✓' : `${b.status} (Mark Done)`}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Society On-Site Composting Tracker */}
        <div className="pop-card flex flex-col justify-between bg-[#F0F9FF] p-6 lg:col-span-5">
          <div>
            <div className="border-b border-[#BAE6FD] pb-3">
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#0284C7] border border-[#BAE6FD]">
                <Leaf className="h-3 w-3" />
                Zero-Haul Wet Treatment
              </span>
              <h3 className="font-display mt-2 text-lg font-bold text-[#0F172A]">
                Society On-Site Composting Tracker
              </h3>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#E0F2FE] bg-white p-3.5">
                <p className="text-xs text-[#475569]">Wet Waste Composted</p>
                <p className="font-display mt-1 text-2xl font-bold text-[#0F172A]">
                  <AnimatedNumber value={metrics.wetKg} suffix=" kg" />
                </p>
              </div>

              <div className="rounded-xl border border-[#BAE6FD] bg-[#ECFEFF] p-3.5">
                <p className="text-xs text-[#0284C7]">Garden Compost Yield</p>
                <p className="font-display mt-1 text-2xl font-bold text-[#0F172A]">
                  <AnimatedNumber value={compostOutputKg} suffix=" kg" />
                </p>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-[#E0F2FE] bg-white p-3.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#475569]">Active Units</span>
                <span className="font-semibold text-[#0284C7]">Aerobic Pit A &amp; B</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span className="text-[#475569]">Methane Avoided</span>
                <span className="font-semibold text-[#0F172A]">
                  {Math.round(metrics.wetKg * 0.8)} kg CO₂e
                </span>
              </div>
            </div>
          </div>

          <form onSubmit={handleCompostSubmit} className="mt-4 border-t border-[#BAE6FD] pt-4">
            <label className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
              Log On-Site Compost Batch (kg)
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                min="1"
                step="0.5"
                required
                value={compostKg}
                onChange={(e) => setCompostKg(e.target.value)}
                className="pop-input font-display font-bold"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#06B6D4] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0EA5E9]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Batch
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Swap, Repair & Donate Board */}
      <div className="pop-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E0F2FE] pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFEFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0284C7]">
              <HeartHandshake className="h-3.5 w-3.5" />
              Neighborhood Action
            </span>
            <h3 className="font-display mt-1.5 text-lg font-bold text-[#0F172A]">
              Swap, Repair &amp; Donate Board
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setShowPostForm((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] px-4 py-2 text-xs font-semibold text-[#0284C7] hover:bg-[#ECFEFF]"
          >
            <Plus className="h-4 w-4" />
            {showPostForm ? 'Cancel' : 'Post Drive / Donate Item'}
          </button>
        </div>

        {showPostForm && (
          <form
            onSubmit={handleCreatePost}
            className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] p-4 sm:grid-cols-12"
          >
            <div className="sm:col-span-3">
              <select
                value={postTag}
                onChange={(e) => setPostTag(e.target.value)}
                className="pop-input"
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
                placeholder="Title (e.g., Study Table & Books)..."
                className="pop-input"
              />
            </div>
            <div className="sm:col-span-4">
              <input
                type="text"
                value={postSchedule}
                onChange={(e) => setPostSchedule(e.target.value)}
                placeholder="Day & time..."
                className="pop-input"
              />
            </div>
            <div className="sm:col-span-9">
              <input
                type="text"
                value={postDetails}
                onChange={(e) => setPostDetails(e.target.value)}
                placeholder="Details..."
                className="pop-input"
              />
            </div>
            <div className="sm:col-span-3">
              <button
                type="submit"
                className="w-full rounded-xl bg-[#06B6D4] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0EA5E9]"
              >
                Publish
              </button>
            </div>
          </form>
        )}

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {communityState.drives.map((drive) => (
            <motion.div
              key={drive.id}
              layout
              className="flex flex-col justify-between rounded-2xl border border-[#E0F2FE] bg-[#F0F9FF] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#0284C7] border border-[#BAE6FD]">
                    <Repeat className="h-3 w-3" />
                    {drive.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#475569]">
                    <Users className="h-3.5 w-3.5 text-[#06B6D4]" />
                    {drive.rsvps} RSVP&apos;d
                  </span>
                </div>
                <h4 className="font-display mt-2.5 text-base font-bold text-[#0F172A]">
                  {drive.title}
                </h4>
                <p className="mt-1 flex items-center gap-1 text-xs font-medium text-[#0284C7]">
                  <Calendar className="h-3.5 w-3.5" />
                  {drive.schedule} • {drive.organizer}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">{drive.details}</p>
              </div>

              <div className="mt-4 border-t border-[#BAE6FD] pt-3">
                <button
                  type="button"
                  onClick={() => onToggleDriveRsvp(drive.id)}
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    drive.joined
                      ? 'border-[#06B6D4] bg-[#06B6D4] text-white'
                      : 'border-[#BAE6FD] bg-white text-[#0284C7] hover:bg-[#ECFEFF]'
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
