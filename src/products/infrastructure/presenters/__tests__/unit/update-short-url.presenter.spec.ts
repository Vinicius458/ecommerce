import { LinkEntity, LinkProps } from '@/products/domain/entities/product.entity';
import { LinkDataBuilder } from '@/products/domain/testing/helpers/product-data-builder';
import { ShortenUrlPresenter } from '@/products/infrastructure/presenters/shorten-url.presenter';
import { instanceToPlain } from 'class-transformer';

describe('UpdateShortUrlPresenter unit tests', () => {
  let props: LinkProps;

  beforeEach(() => {
    props = LinkDataBuilder({ shortCode: 'abc123' });
  });

  it('should set the updateshortUrl property correctly', () => {
    const linkOutput = new LinkEntity(props);
    const sut = new ShortenUrlPresenter(linkOutput);

    expect(sut.shortUrl).toBe(
      `${process.env.APP_BASE_URL}/urls/${linkOutput.shortCode}`,
    );
  });

  it('should serialize correctly using instanceToPlain', () => {
    const linkOutput = new LinkEntity(props);
    const sut = new ShortenUrlPresenter(linkOutput);

    const output = instanceToPlain(sut);

    expect(output).toStrictEqual({
      shortUrl: `${process.env.APP_BASE_URL}/urls/abc123`,
    });
  });
});
