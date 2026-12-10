
const { createApp } = Vue;

createApp({
    data() {
        return {
            selectedImage: null,

            gallery: [
                {
                    image: "Image (1).jpg",
                    title: "My Picture",
                    category: "Personal",
                    description: "A picture of me."
                },
                {
                    image: "Image (2).jpg",
                    title: "Watching Anime",
                    category: "Memories",
                    description: "One of my favorite captured moments."
                },
                {
                    image: "Image (3).jpg",
                    title: "Watching Formula 1",
                    category: "Lifestyle",
                    description: "Another picture worth remembering."
                },
                {
                    image: "Image (5).jpg",
                    title: "randomly taken photo 1",
                    category: "Personal",
                    description: "A new addition to my picture gallery."
                },
                {
                    image: "Image (6).jpg",
                    title: "randomly taken photo 2",
                    category: "Memories",
                    description: "A special moment from my collection."
                },
                {
                    image: "Image (7).jpg",
                    title: "randomly taken photo 3",
                    category: "Lifestyle",
                    description: "Another memorable picture."
                },
                {
                    image: "Image (8).jpg",
                    title: " Winter<3",
                    category: "Personal",
                    description: " My Bias."
                }
            ]
        };
    },

    methods: {
        openImage(picture) {
            this.selectedImage = picture;
        },

        closeImage() {
            this.selectedImage = null;
        }
    }

}).mount("#app");
