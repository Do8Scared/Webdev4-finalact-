const SUPABASE_URL = 'https://bijkaejzrtzqlqlmipbd.supabase.co'; 
const SUPABASE_KEY = 'sb_publishable_87YwOf1y2GRkeJemFmbOwA_wjwDpprt'; 

const { createClient } = supabase; 
const client = createClient(SUPABASE_URL, SUPABASE_KEY); 

document.querySelector('.btn-submit').addEventListener('click', async () => {   
  // Collect values   
  const full_name          = document.getElementById('name').value.trim();   
  const visitor_type       = document.querySelector('input[name="visitor-type"]:checked')?.value;   
  const visit_date         = document.getElementById('date').value;   
  const cleanliness_rating = document.querySelector('input[name="cleanliness"]:checked')?.value;   
  
  // FIX: Removed .join(', ') so this remains an array for Supabase
  const amenities          = [...document.querySelectorAll('input[name="amenities"]:checked')]
                               .map(el => el.value);   
                               
  const comments           = document.getElementById('comments').value.trim();   
  
  // Validation   
  if (!full_name || !visitor_type || !visit_date || !cleanliness_rating) {     
    alert('Please fill out all required fields before submitting.');     
    return;
  } // FIX: Added missing closing brace here!

  // Insert into Supabase   
  const { data, error } = await client     
    .from('feedback')     
    .insert([{       
      full_name,       
      visitor_type,       
      visit_date,       
      cleanliness_rating: parseInt(cleanliness_rating),       
      amenities,       
      comments     
    }]);   

  if (error) {     
    console.error(error);     
    alert('Something went wrong: ' + error.message);   
  } else {     
    alert('Feedback submitted! Thank you.');     
    // Clear the form     
    document.getElementById('name').value = '';     
    document.getElementById('date').value = '';     
    document.getElementById('comments').value = '';     
    document.querySelectorAll('input[type="radio"], input[type="checkbox"]')       
      .forEach(el => el.checked = false); 
  } // FIX: Added missing closing brace here!
});