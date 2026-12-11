const supabase = require('../config/supabaseClient');

async function getAllItems() {
    const { data, error } = await supabase
        .from('items')
        .select('*');
        .order("created_at", { ascending: false });

    if (error) {
        throw error;
    }

    return data;
}

async function getItemById(itemID) {
    const { data, error } = await supabase
        .from('items')
        .select('*')
        .eq('itemID', itemID)
        .single();

    if (error) {
        if (error.code === 'PGRST116') {
            return null;
        }

        throw error;
    }

    return data;
}

module.exports = {
    getAllItems,
    getItemById,
};
