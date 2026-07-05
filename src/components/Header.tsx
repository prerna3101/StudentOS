import { IoMenu, IoNotificationsOutline, IoSchool, IoSearchOutline } from "react-icons/io5";

interface TopbarProps {
  onMenuToggle: () => void;
}

const Topbar = ({ onMenuToggle }: TopbarProps) => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-border bg-surface px-4 shadow-lg shadow-gray-900/5 md:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuToggle}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-text-secondary transition-all duration-300 hover:bg-background hover:text-text-primary md:hidden"
          aria-label="Toggle menu"
        >
          <IoMenu className="text-xl" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
            <IoSchool className="text-lg" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-text-primary sm:text-base">
             StudentOS
            </h1>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <time className="hidden text-sm text-text-secondary lg:block">{today}</time>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-text-secondary transition-all duration-300 hover:bg-background hover:text-primary"
          aria-label="Search"
        >
          <IoSearchOutline className="text-xl" />
        </button>

        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl text-text-secondary transition-all duration-300 hover:bg-background hover:text-text-primary"
          aria-label="Notifications"
        >
          <IoNotificationsOutline className="text-xl" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-accent ring-2 ring-surface" />
        </button>

        <div
          className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-xs font-bold text-white shadow-md"
          aria-label="User profile"
        >
          AD
        </div>
      </div>
    </header>
  );
};

export default Topbar;
