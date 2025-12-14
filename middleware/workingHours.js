// Middleware to allow access only during working hours: Mon-Fri 09:00-17:00
module.exports = function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 - Sun, 1 - Mon, ..., 6 - Sat
  const hour = now.getHours(); // 0 - 23

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17; // 9:00 - 16:59

  if (isWeekday && isWorkingHour) {
    return next();
  }

  // If the request is for static assets (css, images, etc.), allow it so the closed page can be styled.
  const ext = req.path.split('.').pop();
  if (['css', 'png', 'jpg', 'jpeg', 'svg', 'gif'].includes(ext)) {
    return next();
  }

  // Render a simple 'closed' page with current server time
  res.status(200).render('closed', {
    now: now,
    opensAt: 'Monday 09:00',
    closesAt: 'Friday 17:00'
  });
};
