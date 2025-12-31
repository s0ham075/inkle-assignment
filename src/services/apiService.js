const BASE_URL = process.env.REACT_APP_API_BASE_URL;
export const fetchTaxes = async () => {
  try {
    const response = await fetch(`${BASE_URL}/taxes`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching taxes:', error);
    throw error;
  }
};


export const fetchCountries = async () => {
  try {
    const response = await fetch(`${BASE_URL}/countries`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching countries:', error);
    throw error;
  }
};


export const updateTax = async (id, updatedData) => {
  try {
    const response = await fetch(`${BASE_URL}/taxes/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedData),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating tax:', error);
    throw error;
  }
};
