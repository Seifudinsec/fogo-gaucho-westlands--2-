import { useState } from 'react';
import { X, MapPin, Phone } from 'lucide-react';

interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  whatsapp: string;
}

const BRANCHES: Branch[] = [
  {
    id: 'westlands',
    name: 'Westlands',
    address: 'Viking House, Ground Floor, Off Waiyaki Way, Westlands',
    phone: '+254 712 123456',
    whatsapp: '254712123456',
  },
  {
    id: 'kilimani',
    name: 'Kilimani',
    address: 'Galana Plaza, Ground Floor, Off Argwings Khodhek Road, Kilimani',
    phone: '+254 715 414141',
    whatsapp: '254715414141',
  },
  {
    id: 'mombasa',
    name: 'Mombasa',
    address: 'Mombasa Road, Nairobi',
    phone: '+254 701 111444',
    whatsapp: '254701111444',
  },
];

interface BranchSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBranch: (branch: Branch) => void;
  actionType?: 'reserve' | 'order' | 'delivery' | 'updates';
}

export default function BranchSelector({
  isOpen,
  onClose,
  onSelectBranch,
  actionType = 'reserve',
}: BranchSelectorProps) {
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);

  if (!isOpen) return null;

  const actionText = {
    reserve: 'Reserve a Table',
    order: 'Place an Order',
    delivery: 'Order for Delivery',
    updates: 'Join WhatsApp Updates',
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-b from-[oklch(0.15_0.01_80)] to-[oklch(0.12_0.01_80)] rounded-lg max-w-md w-full border border-[oklch(0.25_0.01_80)] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[oklch(0.25_0.01_80)]">
          <div>
            <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Select Branch
            </h2>
            <p className="text-sm text-[oklch(0.7_0.02_80)] mt-1">{actionText[actionType]}</p>
          </div>
          <button
            onClick={onClose}
            className="text-[oklch(0.7_0.02_80)] hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Branch List */}
        <div className="p-6 space-y-3 max-h-96 overflow-y-auto">
          {BRANCHES.map((branch) => (
            <button
              key={branch.id}
              onClick={() => {
                setSelectedBranch(branch.id);
                onSelectBranch(branch);
              }}
              className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                selectedBranch === branch.id
                  ? 'border-[oklch(0.75_0.15_80)] bg-[oklch(0.25_0.08_80)]'
                  : 'border-[oklch(0.25_0.01_80)] bg-[oklch(0.18_0.01_80)] hover:border-[oklch(0.6_0.1_80)]'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  <MapPin size={18} className="text-[oklch(0.75_0.15_80)]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-white text-lg">{branch.name}</h3>
                  <p className="text-xs text-[oklch(0.65_0.02_80)] mt-1">{branch.address}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Phone size={14} className="text-[oklch(0.6_0.1_80)]" />
                    <a
                      href={`tel:${branch.phone}`}
                      className="text-sm text-[oklch(0.75_0.15_80)] hover:underline"
                    >
                      {branch.phone}
                    </a>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-[oklch(0.25_0.01_80)] bg-[oklch(0.14_0.01_80)]">
          <p className="text-xs text-[oklch(0.6_0.02_80)] text-center">
            Select a branch to proceed with WhatsApp
          </p>
        </div>
      </div>
    </div>
  );
}

export { BRANCHES };
export type { Branch };
