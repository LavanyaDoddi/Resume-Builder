import fs from 'fs'
import path from 'path'

import Resume from '../models/resumeModel.js'
import upload from '../middleware/uploadMiddleware.js'
import { error } from 'console'

export const uploadResumeImages = async (req, res) => {

    try {

        //Configure multer to handle images
        upload.fields([{ name: "thumbnail" }, { name: 'profileImage' }])
            (req, res, async (err) => {
                if (err) {
                    return res.status(400).json({ message: "file upload failed", err: error.message })
                }

                const resumeId = req.params.id;
                const resume = await Resume.findOne({ _id: resumeId, resumeId: req.user._id })

                if (!resume) {
                    return res.status(404).json({ message: "Resume not found or unauthorized" })
                }

                //Use process cws to locate uplods folder

                const uploadsFolder = path.join(process.cwd(), "uploads")
                const baseUrl = ` ${req.protoco}://${req.get("host")}`

                const newThumbnail = req.files.thumbnail?.[0]
                const newProfileImage = req.files.profileImage?.[0];

                if (newThumbnail) {
                    if (resume.thumbnailLink) {
                        const oldThumbnail = path.join(uploadsFolder, path.basename(resume.thumbnailLink))

                        if (fs.existsSync(oldThumbnail))

                            fs.unlinkSync(oldThumbnail)

                    }

                    resume.thumbnailLink = `${baseUrl}/uploads/${newThumbnail.filename}`
                }


                // same for profilepreview image

                if (newProfileImage) {
                    if (resume.profileInfo?.profilePreviewUrl) {
                        const oldProfile = path.join(uploadsFolder, path.basename(resume.profileInfo.profilePreviewUrl))

                        if (fs.existsSync(oldProfile))

                            fs.unlinkSync(oldProfile)

                    }

                    resume.profileInfo.profilePreviewUrl = `${baseUrl}/uploads/${newProfileImage.filename}`
                }

                await resume.save()
                res.status(200).json({
                    message: "Image uploaded successfully",
                    thumbnailLink: resume.thumbnailLink,
                    profilePreviewUrl: resume.profileInfo.profilePreviewUrl
                })
            })

    } catch (err) {

        console.error("error uploading image", err);
        res.json(500).join({
            message: "failed to upload images",
            error: err.message
        })

    }

}