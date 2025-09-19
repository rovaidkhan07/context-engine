// Content Processing Controller
// Handles content processing operations

import { BaseController } from '../../shared/baseController.js';
import { ContentModificationController } from './contentModificationController.js';
import { ContentTranslationController } from './contentTranslationController.js';
import { ContentRewriteController } from './contentRewriteController.js';
import { SeoController } from './seoController.js';

export class ContentProcessingController extends BaseController {
  constructor(env) {
    super(env);
    this.contentModification = new ContentModificationController(env);
    this.contentTranslation = new ContentTranslationController(env);
    this.contentRewrite = new ContentRewriteController(env);
    this.seo = new SeoController(env);
  }

  // Shorten content
  async shortenContent(request) {
    return await this.contentModification.shortenContent(request);
  }

  // Expand content
  async expandContent(request) {
    return await this.contentModification.expandContent(request);
  }

  // Rewrite content
  async rewriteContent(request) {
    return await this.contentRewrite.rewriteContent(request);
  }

  // Translate content
  async translateContent(request) {
    return await this.contentTranslation.translateContent(request);
  }

  // Adjust tone
  async adjustTone(request) {
    return await this.contentTranslation.adjustTone(request);
  }

  // SEO optimize content
  async seoOptimizeContent(request) {
    return await this.seo.seoOptimizeContent(request);
  }
}
