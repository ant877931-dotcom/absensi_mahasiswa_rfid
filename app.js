const SUPABASE_URL = "https://zgjtyjbufyijhibnpqdt.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpnanR5amJ1ZnlpamhpYm5wcWR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU1NjM5NDMsImV4cCI6MjA5MTEzOTk0M30.UG-gIcGIeL2kUbxGfuRr5YEakmbJyOeS0dHZD-Jg51Q"; // Ganti dengan anon key Anda
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function init() {
    const { data } = await supabaseClient.from('settings').select('*').single();
    if (data) {
        document.getElementById('jamMasuk').value = data.jam_masuk;
        document.getElementById('jamTerlambat').value = data.jam_terlambat;
    }
    // Set default date to today
    document.getElementById('filterTanggal').valueAsDate = new Date();
    loadAbsensi();
}

async function updateSettings() {
    const jm = document.getElementById('jamMasuk').value;
    const jt = document.getElementById('jamTerlambat').value;
    await supabaseClient.from('settings').update({ jam_masuk: jm, jam_terlambat: jt }).eq('id', 1);
    alert("Setting berhasil diperbarui!");
}

async function loadAbsensi() {
    const tgl = document.getElementById('filterTanggal').value;
    const { data } = await supabaseClient.from('absensi')
        .select('*')
        .gte('created_at', `${tgl}T00:00:00Z`)
        .lte('created_at', `${tgl}T23:59:59Z`)
        .order('created_at', { ascending: false });

    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = data.map(item => `
        <tr>
            <td>${new Date(item.created_at).toLocaleTimeString()}</td>
            <td>${item.nama}</td>
            <td>${item.uid}</td>
            <td><strong>${item.status}</strong></td>
        </tr>
    `).join('');
}

init();
