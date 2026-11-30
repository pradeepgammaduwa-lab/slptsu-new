import { useState } from 'react';
import { X, ZoomIn, Images } from 'lucide-react';
import { SafeImage } from './SafeImage';

const GALLERY_IMAGES = [
  { id: 'g-1', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.25_AM_995397e2.jpeg', title: 'SLPTSU Union Gathering & Protest' },
  { id: 'g-2', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.26_AM_7e96bd36.jpeg', title: 'Union Leadership & Police Discussion' },
  { id: 'g-3', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.28_AM__1__0e60edd3.jpeg', title: 'Press Briefing & Media Conference' },
  { id: 'g-4', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.28_AM_412290a5.jpeg', title: 'Union Executive Meeting' },
  { id: 'g-5', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.29_AM_7333f83b.jpeg', title: 'Colombo Rally & Banner Procession' },
  { id: 'g-6', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.31_AM_b069654a.jpeg', title: 'Members Workshop & Discussion Session' },
  { id: 'g-7', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.32_AM_a4366dd9.jpeg', title: 'Press Conference with National Media' },
  { id: 'g-8', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.33_AM__1__8788a61d.jpeg', title: 'Inter-Union Solidarity Meeting' },
  { id: 'g-9', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.33_AM_c38a9a5f.jpeg', title: 'Protest Campaign in Colombo' },
  { id: 'g-10', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.34_AM__1__1715ca67.jpeg', title: 'Union Delegates in Assembly' },
  { id: 'g-11', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.34_AM__2__9963ab22.jpeg', title: 'Historic Union Gathering' },
  { id: 'g-12', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.34_AM_69fcfcb3.jpeg', title: 'Headquarters Meeting & Consultations' },
  { id: 'g-13', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.35_AM__1__ecf3fb8c.jpeg', title: 'Monastic and Trade Union Solidarity' },
  { id: 'g-14', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.35_AM_28149b30.jpeg', title: 'Annual General Conference Proceedings' },
  { id: 'g-15', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.36_AM__1__8eaa55f7.jpeg', title: 'Certificate Awarding Ceremony' },
  { id: 'g-16', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.36_AM__2__c6a9f7b5.jpeg', title: 'Kandy Post Office Protest & Rally' },
  { id: 'g-17', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.36_AM_ecbf695d.jpeg', title: 'Branch Delegates Consultation' },
  { id: 'g-18', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.37_AM_d28056c6.jpeg', title: 'Conference Hall Assembly' },
  { id: 'g-19', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.40_AM__1__a1bcfbb5.jpeg', title: 'Executive Officers Addressing Members' },
  { id: 'g-20', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.40_AM_5374a958.jpeg', title: 'International Guest Exchange' },
  { id: 'g-21', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.41_AM__1__ff0496bf.jpeg', title: 'Workers Struggle Center Assembly' },
  { id: 'g-22', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.41_AM__2__89de0a01.jpeg', title: 'International Delegates Handshake' },
  { id: 'g-23', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.41_AM_51fed7ba.jpeg', title: 'Postal Workers Banner Parade' },
  { id: 'g-24', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.42_AM__1__1737a21d.jpeg', title: 'Historical Conference Session' },
  { id: 'g-25', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.42_AM_45de747c.jpeg', title: '62nd Annual General Conference Delegates' },
  { id: 'g-26', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.43_AM__1__f0c4c4ef.jpeg', title: 'Conference Workshop & Presentation' },
  { id: 'g-27', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.43_AM_f801f884.jpeg', title: 'Founding Leaders Document Review' },
  { id: 'g-28', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.44_AM_86d7bdab.jpeg', title: 'Union Executive Table Discussions' },
  { id: 'g-29', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.45_AM_9930e07d.jpeg', title: 'Traditional Lamp Lighting Ceremony' },
  { id: 'g-30', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.46_AM__1__c8ae06a3.jpeg', title: 'Historical Union Banner Entrance' },
  { id: 'g-31', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.46_AM__2__3ce50a83.jpeg', title: 'Vintage Union Meeting Archive' },
  { id: 'g-32', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.46_AM_4e40b3fe.jpeg', title: 'Early Days Organizing Committee' },
  { id: 'g-33', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.47_AM_55c4ee03.jpeg', title: 'Founders Speech at Podium' },
  { id: 'g-34', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.50_AM_f1829534.jpeg', title: 'Union Leaders at Assembly Table' },
  { id: 'g-35', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.51_AM__1__4aecb87a.jpeg', title: 'Women Officers in Union Governance' },
  { id: 'g-36', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.51_AM_3800fc08.jpeg', title: 'President Addressing General Body' },
  { id: 'g-37', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.52_AM__1__d989e787.jpeg', title: 'Auditorium Packed with Postal Delegates' },
  { id: 'g-38', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.52_AM__2__4e341b3a.jpeg', title: 'Annual Conference Audience' },
  { id: 'g-39', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.52_AM__3__fdc96348.jpeg', title: 'Delegate Registration Desk' },
  { id: 'g-40', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.52_AM_011b08a7.jpeg', title: 'Committee Meeting Session' },
  { id: 'g-41', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.53_AM__1__691de47e.jpeg', title: 'Harmonica Performance at Union Event' },
  { id: 'g-42', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.53_AM_bcfb867d.jpeg', title: 'Kalutara Branch Postal Officers' },
  { id: 'g-43', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.54_AM__1__b539604b.jpeg', title: 'Members in Convention Hall' },
  { id: 'g-44', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.54_AM__2__450695e6.jpeg', title: 'Audience Listening to General Secretary' },
  { id: 'g-45', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.54_AM_27635dbb.jpeg', title: '50th Golden Jubilee Cultural Dance' },
  { id: 'g-46', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.55_AM__1__a70a66a2.jpeg', title: 'Archive Historical Delegates' },
  { id: 'g-47', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.55_AM__2__94c5ebc4.jpeg', title: 'Founding President Address' },
  { id: 'g-48', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.55_AM_d88c522c.jpeg', title: 'Union Banner Presentation' },
  { id: 'g-49', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.56_AM__1__99d31564.jpeg', title: 'International Speaker at Podium' },
  { id: 'g-50', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.56_AM__2__abb118b4.jpeg', title: 'Union Leadership Group Photo' },
  { id: 'g-51', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.56_AM_8696a588.jpeg', title: 'Archive Conference Discussion' },
  { id: 'g-52', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.57_AM__1__3c3bf932.jpeg', title: 'Archive Committee Table' },
  { id: 'g-53', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.57_AM__2__b2f4edf4.jpeg', title: 'Conference Buffet & Fellowship' },
  { id: 'g-54', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.57_AM_8d0a5622.jpeg', title: 'Full Assembly Hall Session' },
  { id: 'g-55', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.58_AM__1__336ec42f.jpeg', title: 'Historical Audit Committee' },
  { id: 'g-56', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.58_AM__2__6dad5660.jpeg', title: 'Union Leaders Strategy Meeting' },
  { id: 'g-57', src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_6.59.58_AM_322d0e25.jpeg', title: 'Postal Service Workers Convention' },
];

export function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string } | null>(null);

  return (
    <div className="bg-[#F5F5F5] min-h-screen pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#800D1B]/10 text-[#800D1B] px-3.5 py-1 rounded-sm text-xs font-bold uppercase tracking-wider mb-3">
            <Images className="w-4 h-4" />
            <span>ඡායාරූප ගැලරිය · Official Photo Gallery</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#222222] tracking-tight mb-4">
            ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමයේ ඡායාරූප ගැලරිය
          </h1>
          <p className="text-base text-neutral-600 leading-relaxed">
            සංගමයේ ඉතිහාසය, මහා සම්මේලන, වෘත්තීය සමිති ක්‍රියාකාරකම්, වැඩමුළු සහ ජාත්‍යන්තර සමුළු වල විශේෂ අවස්ථා ඇතුළත් ඡායාරූප එකතුව.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {GALLERY_IMAGES.map((img) => (
            <div
              key={img.id}
              onClick={() => setSelectedImage(img)}
              className="group bg-white rounded-sm overflow-hidden border border-neutral-200 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] bg-neutral-900 overflow-hidden relative">
                <SafeImage
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  fallbackLabel="SLPTSU Gallery Photo"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <div className="w-10 h-10 rounded-full bg-[#B51224] flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                <p className="text-xs font-bold text-[#222222] group-hover:text-[#B51224] transition-colors line-clamp-2">
                  {img.title}
                </p>
                <span className="text-[11px] font-mono text-neutral-400 mt-2">SLPTSU Archive</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close Preview"
              className="absolute -top-12 right-0 bg-white/20 hover:bg-[#B51224] text-white p-2 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="w-full max-h-[75vh] flex items-center justify-center bg-black rounded-sm overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="max-h-[75vh] max-w-full object-contain"
              />
            </div>
            <div className="mt-4 text-center">
              <h3 className="text-lg font-bold text-white mb-1">{selectedImage.title}</h3>
              <p className="text-xs text-neutral-400">ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය — ඡායාරූප ගැලරිය</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
