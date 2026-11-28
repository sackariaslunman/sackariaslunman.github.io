// Counts picture changes in the header banner, so the hourglass stays in step with it.
export const bannerClock = $state({ shifts: 0 });

// The banner registers a function here that changes the picture now. The hourglass calls skipPicture().
let skipHandler: (() => void) | null = null;
export const registerSkip = (handler: (() => void) | null) => {
    skipHandler = handler;
};
export const skipPicture = () => skipHandler?.();
