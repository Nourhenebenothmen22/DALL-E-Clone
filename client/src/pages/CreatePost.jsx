import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { preview } from '../assets';
import { getRandomPrompt } from '../utils';
import { FormField, Loader } from '../components';

function CreatePost() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    prompt: '',
    photo: ''
  });
  const [generatingImg, setGeneratingImg] = useState(false);
  const [loading, setLoading] = useState(false);

  const generateImage = async () => {
    if (form.prompt) {
      try {
        setGeneratingImg(true);
        setForm({ ...form, photo: '' });

        // ✅ Solution directe avec Pollinations.ai
        const encodedPrompt = encodeURIComponent(form.prompt);
        const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=512&height=512&nologo=true`;
        
        // Tester si l'image est accessible
        const testImage = new Image();
        testImage.onload = () => {
          setForm({ ...form, photo: imageUrl + '&timestamp=' + Date.now() });
          setGeneratingImg(false);
        };
        testImage.onerror = () => {
          throw new Error('Failed to load image');
        };
        testImage.src = imageUrl;

        // Timeout après 30 secondes
        setTimeout(() => {
          if (generatingImg) {
            setGeneratingImg(false);
            alert('Image generation timeout. Please try again.');
          }
        }, 30000);

      } catch (error) {
        console.error("Error generating image:", error);
        alert("Failed to generate image. Please try a different prompt.");
        setGeneratingImg(false);
      }
    } else {
      alert("Please enter a prompt first");
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.prompt || !form.photo) {
    alert('Please generate an image first');
    return;
  }

  try {
    setLoading(true);

    // 🔗 Appel backend (POST)
    const response = await fetch('http://localhost:8080/api/v1/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(form), // { name, prompt, photo }
    });

    const data = await response.json();

    if (response.ok) {
      alert('✅ Post shared successfully!');
      navigate('/');
    } else {
      alert(`❌ Failed: ${data.error || 'Unknown error'}`);
    }
  } catch (error) {
    console.error("❌ Error sharing post:", error);
    alert('Failed to share post with community');
  } finally {
    setLoading(false);
  }
};


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSurpriseMe = () => {
    const randomPrompt = getRandomPrompt(form.prompt);
    setForm({ ...form, prompt: randomPrompt });
  };

  return (
    <section className='max-w-7xl mx-auto'>
      <div>
        <h1 className="font-extrabold text-[#222328] text-[32px]">Create</h1>
        <p className="mt-2 text-[#666e75] text-[16px] max-w-[500px]">
          Create imaginative and visually stunning images through AI and share them with community
        </p>
      </div>

      <form className='mt-16 max-w-3xl' onSubmit={handleSubmit}>
        <div className='flex flex-col gap-5'>
          <FormField
            labelName="Your Name"
            type="text"
            name="name"
            placeholder="Ex., john doe"
            value={form.name}
            handleChange={handleChange}
          />

          <FormField
            labelName="Prompt"
            type="text"
            name="prompt"
            placeholder="An Impressionist oil painting of sunflowers in a purple vase…"
            value={form.prompt}
            handleChange={handleChange}
            isSurpriseMe
            handleSurpriseMe={handleSurpriseMe}
          />

          <div className="relative bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 w-64 p-3 h-64 flex justify-center items-center">
            {form.photo ? (
              <img
                src={form.photo}
                alt={form.prompt}
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.src = preview;
                  alert('Failed to load image. Please generate again.');
                }}
              />
            ) : (
              <img
                src={preview}
                alt="preview"
                className="w-9/12 h-9/12 object-contain opacity-40"
              />
            )}
            {generatingImg && (
              <div className="absolute inset-0 z-0 flex justify-center items-center bg-[rgba(0,0,0,0.5)] rounded-lg">
                <Loader />
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex gap-5">
          <button
            type="button"
            onClick={generateImage}
            disabled={generatingImg}
            className="text-white bg-green-700 font-medium rounded-md text-sm w-full sm:w-auto px-5 py-2.5 text-center disabled:opacity-50"
          >
            {generatingImg ? 'Generating...' : 'Generate'}
          </button>
        </div>

        <div className="mt-10">
          <p className="mt-2 text-[#666e75] text-[14px]">
            ** Once you have created the image you want, you can share it with others in the community **
          </p>
          <button
            type="submit"
            disabled={loading || !form.photo}
            className="mt-3 text-white bg-[#6469ff] font-medium rounded-md text-sm w-full sm:w-auto px-5 py-2.5 text-center disabled:opacity-50"
          >
            {loading ? 'Sharing...' : 'Share with the Community'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default CreatePost;