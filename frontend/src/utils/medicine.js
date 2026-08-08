const categoryIcons = {
    Tablets: '💊',
    Syrups: '🧴',
    Capsules: '🔵',
    Ointments: '🧴',
    Drops: '💧',
    Vitamins: '🌿',
};

const categoryColors = {
    Tablets: 'from-blue-500 to-indigo-600',
    Syrups: 'from-amber-500 to-orange-600',
    Capsules: 'from-emerald-500 to-teal-600',
    Ointments: 'from-pink-500 to-rose-600',
    Drops: 'from-cyan-500 to-blue-600',
    Vitamins: 'from-green-500 to-emerald-600',
};

export const getMedicineCategoryIcon = (category) => categoryIcons[category] || '💊';
export const getMedicineCategoryColor = (category) => categoryColors[category] || 'from-primary to-accent';
