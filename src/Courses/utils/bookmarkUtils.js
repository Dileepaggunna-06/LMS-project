// Bookmark utility functions
const BOOKMARKS_KEY = "course_bookmarks";

export const getBookmarks = () => {
  try {
    const bookmarks = localStorage.getItem(BOOKMARKS_KEY);
    return bookmarks ? JSON.parse(bookmarks) : [];
  } catch (error) {
    console.error("Error getting bookmarks:", error);
    return [];
  }
};

export const toggleBookmark = (course) => {
  try {
    const bookmarks = getBookmarks();
    const existingIndex = bookmarks.findIndex(
      (b) => b.id === course.id || b.name === course.name
    );

    if (existingIndex >= 0) {
      // Remove bookmark
      bookmarks.splice(existingIndex, 1);
    } else {
      // Add bookmark
      bookmarks.push(course);
    }

    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    return bookmarks;
  } catch (error) {
    console.error("Error toggling bookmark:", error);
    return [];
  }
};

export const isBookmarked = (course) => {
  const bookmarks = getBookmarks();
  return bookmarks.some(
    (b) => b.id === course.id || b.name === course.name
  );
};

