import type { Schema, Struct } from '@strapi/strapi';

export interface ComponentsFxStatItem extends Struct.ComponentSchema {
  collectionName: 'components_components_fx_stat_items';
  info: {
    displayName: 'Fx Stat Item';
  };
  attributes: {
    displayOrder: Schema.Attribute.Integer;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComponentsPricingFeature extends Struct.ComponentSchema {
  collectionName: 'components_components_pricing_features';
  info: {
    displayName: 'Pricing Feature';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComponentsRobotBenefit extends Struct.ComponentSchema {
  collectionName: 'components_components_robot_benefits';
  info: {
    displayName: 'Robot Benefit';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    displayOrder: Schema.Attribute.Integer;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComponentsRobotFeature extends Struct.ComponentSchema {
  collectionName: 'components_components_robot_features';
  info: {
    displayName: 'Robot Feature';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ComponentsTraderTestimonial extends Struct.ComponentSchema {
  collectionName: 'components_components_trader_testimonials';
  info: {
    displayName: 'Trader Testimonial';
  };
  attributes: {
    avatarText: Schema.Attribute.String;
    content: Schema.Attribute.String & Schema.Attribute.Required;
    displayOrder: Schema.Attribute.Integer;
    rating: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      >;
    userName: Schema.Attribute.String & Schema.Attribute.Required;
    userTitle: Schema.Attribute.String;
  };
}

export interface ComponentsTrustIndicator extends Struct.ComponentSchema {
  collectionName: 'components_components_trust_indicators';
  info: {
    displayName: 'Trust Indicator';
  };
  attributes: {
    displayOrder: Schema.Attribute.Integer;
    highlight: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HeroHeroFeature extends Struct.ComponentSchema {
  collectionName: 'components_hero_hero_features';
  info: {
    displayName: 'Hero Feature';
  };
  attributes: {
    icon: Schema.Attribute.String;
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'components.fx-stat-item': ComponentsFxStatItem;
      'components.pricing-feature': ComponentsPricingFeature;
      'components.robot-benefit': ComponentsRobotBenefit;
      'components.robot-feature': ComponentsRobotFeature;
      'components.trader-testimonial': ComponentsTraderTestimonial;
      'components.trust-indicator': ComponentsTrustIndicator;
      'hero.hero-feature': HeroHeroFeature;
      'shared.media': SharedMedia;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
    }
  }
}
