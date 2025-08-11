import mongoose from "mongoose"

const ResumeSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectID,
        ref: "User",
        requried: true
    },
    title: {
        type: String,
        requried: true
    },
    thumbnailLink: {
        type: String
    },
    template: {
        type: mongoose.Schema.Types.Mixed,
        ColorPalette: [String]
    },

    profileInfo: {
        profilePreviewUrl: String,
        fullName: String,
        designation: String,
        summary: String
    },

    contactInfo: {
        email: String,
        phone: String,
        location: String,
        linkedin: String,
        github: String,
        website: String,
    },
    workExperience: [{
        company: String,
        role: String,
        startDate: String,
        endDate: String,
        descrition: String,
    }],
    education: [{
        degree: String,
        institution: String,
        startDate: String,
        endDate: String,
    },
    ],
    skills: [{
        name: String,
        progress: Number
    },],
    projects: [{
        title: String,
        description: String,
        github: String,
        livedemo: String
    },],
    certification: [{
        title: String,
        issuer: String,
        year: String,
    },],
    languages: [{
        name: String,
        progress: Number,

    },],
    interests: [String]

},

    {
        timestamps: { createdAt: "createAt", updatedAt: "updatedAt" }
    }

)


export default mongoose.model("Resume", ResumeSchema)