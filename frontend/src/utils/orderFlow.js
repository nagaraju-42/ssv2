
export function ownerActions(order) {
  const actions = []
  if (order.status === 'PLACED')            actions.push('CONFIRMED')
  if (order.status === 'CONFIRMED')         actions.push('PREPARING')
  if (order.status === 'PREPARING')         actions.push('READY_FOR_PICKUP')
  if (order.status === 'READY_FOR_PICKUP' && order.orderType !== 'DELIVERY') actions.push('DELIVERED')
  if (order.status === 'READY_FOR_PICKUP' && order.orderType === 'DELIVERY') actions.push('PICKED_UP')
  if (order.status === 'PICKED_UP')         actions.push('OUT_FOR_DELIVERY')
  if (order.status === 'OUT_FOR_DELIVERY')  actions.push('DELIVERED')
  if (!['DELIVERED', 'CANCELLED'].includes(order.status)) actions.push('CANCELLED')
  return actions
}

export function riderActions(order) {
  if (order.status === 'READY_FOR_PICKUP')  return ['PICKED_UP']
  if (order.status === 'PICKED_UP')         return ['OUT_FOR_DELIVERY']
  if (order.status === 'OUT_FOR_DELIVERY')  return ['DELIVERED']
  return []
}
