const fileInput = document.getElementById('videoUpload');
const videoPreview = document.getElementById('videoPreview');
const previewContainer = document.getElementById('previewContainer');

fileInput.addEventListener('change', function() {
  const file = this.files[0];

  if (file) {
    // Create a temporary URL for the selected file
    const videoURL = URL.createObjectURL(file);
    
    // Set the preview source and display it
    videoPreview.src = videoURL;
    previewContainer.style.display = 'block';
    
    // Optional: Clean up memory when video finishes loading
    videoPreview.onload = () => {
      URL.revokeObjectURL(videoURL);
    };
  }
});
