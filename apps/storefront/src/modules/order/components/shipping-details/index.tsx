import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { Heading, Text } from "@modules/common/components/ui"

import Divider from "@modules/common/components/divider"

type ShippingDetailsProps = {
  order: HttpTypes.StoreOrder
}

type OrderWithFulfillments = HttpTypes.StoreOrder & {
  fulfillments?: Array<{
    labels?: Array<{
      id?: string
      tracking_number?: string
      tracking_url?: string
    }>
  }>
}

const ShippingDetails = ({ order }: ShippingDetailsProps) => {
  const trackingLabels = (
    (order as OrderWithFulfillments).fulfillments ?? []
  ).flatMap((f) =>
    (f.labels ?? []).filter(
      (l): l is { id?: string; tracking_number: string; tracking_url?: string } =>
        Boolean(l?.tracking_number)
    )
  )

  return (
    <div>
      <Heading level="h2" className="flex flex-row text-3xl-regular my-6">
        Delivery
      </Heading>
      <div className="flex items-start gap-x-8">
        <div
          className="flex flex-col w-1/3"
          data-testid="shipping-address-summary"
        >
          <Text className="txt-medium-plus text-ui-fg-base mb-1">
            Shipping Address
          </Text>
          <Text className="txt-medium text-ui-fg-subtle">
            {order.shipping_address?.first_name}{" "}
            {order.shipping_address?.last_name}
          </Text>
          <Text className="txt-medium text-ui-fg-subtle">
            {order.shipping_address?.address_1}{" "}
            {order.shipping_address?.address_2}
          </Text>
          <Text className="txt-medium text-ui-fg-subtle">
            {order.shipping_address?.postal_code},{" "}
            {order.shipping_address?.city}
          </Text>
          <Text className="txt-medium text-ui-fg-subtle">
            {order.shipping_address?.country_code?.toUpperCase()}
          </Text>
        </div>

        <div
          className="flex flex-col w-1/3 "
          data-testid="shipping-contact-summary"
        >
          <Text className="txt-medium-plus text-ui-fg-base mb-1">Contact</Text>
          <Text className="txt-medium text-ui-fg-subtle">
            {order.shipping_address?.phone}
          </Text>
          <Text className="txt-medium text-ui-fg-subtle">{order.email}</Text>
        </div>

        <div
          className="flex flex-col w-1/3"
          data-testid="shipping-method-summary"
        >
          <Text className="txt-medium-plus text-ui-fg-base mb-1">Method</Text>
          <Text className="txt-medium text-ui-fg-subtle">
            {(order.shipping_methods?.[0] as { name?: string })?.name} (
            {convertToLocale({
              amount: order.shipping_methods?.[0]?.total ?? 0,
              currency_code: order.currency_code,
            })}
            )
          </Text>
          {trackingLabels.length > 0 && (
            <>
              <Text className="txt-medium-plus text-ui-fg-base mt-3 mb-1">
                Tracking
              </Text>
              {trackingLabels.map((label, idx) =>
                label.tracking_url && /^https?:\/\//.test(label.tracking_url) ? (
                  <a
                    key={label.id ?? `${label.tracking_number}-${idx}`}
                    href={label.tracking_url}
                    target="_blank"
                    rel="noreferrer"
                    className="txt-medium text-ui-fg-subtle underline"
                    data-testid="shipping-tracking-number"
                  >
                    {label.tracking_number}
                  </a>
                ) : (
                  <Text
                    key={label.id ?? `${label.tracking_number}-${idx}`}
                    className="txt-medium text-ui-fg-subtle"
                    data-testid="shipping-tracking-number"
                  >
                    {label.tracking_number}
                  </Text>
                )
              )}
            </>
          )}
        </div>
      </div>
      <Divider className="mt-8" />
    </div>
  )
}

export default ShippingDetails
