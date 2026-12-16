
export const MemoraLogo = ({ size = 24, ...props }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    width={size} 
    height={size} 
    xmlns="http://www.w3.org/2000/svg" 
    {...props}
  >
    <path 
      d="M3 19V7.5C3 5.01 5.01 3 7.5 3S12 5.01 12 7.5V16.5c0 2.49 2.01 4.5 4.5 4.5s4.5-2.01 4.5-4.5V5" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
    <circle cx="7.5" cy="7.5" r="2.2" fill="currentColor" />
    <circle cx="16.5" cy="16.5" r="2.2" fill="currentColor" />
  </svg>
);

// Lucide aliases retain existing component interfaces throughout the app.
export { Volume2 as SpeakerIcon, Square as StopIcon, Palette as PaletteIcon, Trash2 as TrashIcon, Plus as PlusIcon, ArrowUp as SendIcon, LogOut as LogoutIcon, PanelLeft as MenuIcon, Eye as EyeIcon, EyeOff as EyeOffIcon, Ellipsis as MoreIcon, Pencil as EditIcon, Mic as MicIcon, AudioLines as MicActiveIcon, MicOff as MicOffIcon } from "lucide-react";
