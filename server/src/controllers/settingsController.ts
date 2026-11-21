import { Response, NextFunction } from 'express';
import { WebsiteSettings } from '../models/WebsiteSettings.js';
import { AuthRequest } from '../types/index.js';

// GET /api/settings
export const getSettings = async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    let settings = await WebsiteSettings.findOne();
    if (!settings) {
      settings = await WebsiteSettings.create({});
    }
    res.status(200).json({ success: true, settings });
  } catch (error) {
    next(error);
  }
};

// PUT /api/settings
export const updateSettings = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    let settings = await WebsiteSettings.findOne();
    if (!settings) {
      settings = new WebsiteSettings();
    }

    const { siteTitle, metaDescription, keywords, ogImageUrl, footerText, publishedSections } = req.body;

    if (siteTitle) settings.siteTitle = siteTitle;
    if (metaDescription) settings.metaDescription = metaDescription;
    if (keywords) {
      settings.keywords = Array.isArray(keywords) ? keywords : JSON.parse(keywords);
    }
    if (ogImageUrl !== undefined) settings.ogImageUrl = ogImageUrl;
    if (footerText) settings.footerText = footerText;
    if (publishedSections) {
      settings.publishedSections = {
        ...settings.publishedSections,
        ...publishedSections,
      };
    }

    await settings.save();

    res.status(200).json({
      success: true,
      message: 'Website settings updated successfully',
      settings,
    });
  } catch (error) {
    next(error);
  }
};
